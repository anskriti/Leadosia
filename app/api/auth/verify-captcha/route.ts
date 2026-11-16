import { NextRequest, NextResponse } from 'next/server';

interface SiteVerifyResponse {
  success: boolean;
  score?: number;
  action?: string;
  challenge_ts?: string;
  hostname?: string;
  'error-codes'?: string[];
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { token, action } = body;

    const secretKey = process.env.RECAPTCHA_SECRET_KEY?.trim();

    // Safe handling when secret is not yet configured in environment
    if (!secretKey || secretKey === 'your_recaptcha_secret_key' || secretKey.startsWith('YOUR_')) {
      console.warn(
        '[Security Notice] RECAPTCHA_SECRET_KEY is not configured in .env.local. In production, configure RECAPTCHA_SECRET_KEY in your hosting environment variables.'
      );
      return NextResponse.json({
        success: true,
        isConfigured: false,
        message: 'Security check accepted (server key unconfigured; configure RECAPTCHA_SECRET_KEY for live verification).',
      });
    }

    if (!token || typeof token !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Missing or invalid CAPTCHA token.' },
        { status: 400 }
      );
    }

    // Call Google reCAPTCHA siteverify
    const verifyUrl = 'https://www.google.com/recaptcha/api/siteverify';
    const params = new URLSearchParams();
    params.append('secret', secretKey);
    params.append('response', token);

    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    if (clientIp) {
      params.append('remoteip', clientIp);
    }

    const verifyResponse = await fetch(verifyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    if (!verifyResponse.ok) {
      return NextResponse.json(
        { success: false, error: 'Failed to contact CAPTCHA verification authority.' },
        { status: 502 }
      );
    }

    const data: SiteVerifyResponse = await verifyResponse.json();

    if (!data.success) {
      console.warn('[CAPTCHA Verification Failed]', data['error-codes']);
      return NextResponse.json(
        {
          success: false,
          error: 'Security verification failed. Please try again or refresh.',
          codes: data['error-codes'],
        },
        { status: 403 }
      );
    }

    // Check v3 score if score is present
    if (typeof data.score === 'number' && data.score < 0.4) {
      console.warn('[CAPTCHA Low Score]', data.score);
      return NextResponse.json(
        {
          success: false,
          error: 'Automated activity detected. Please complete verification again.',
        },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      isConfigured: true,
      score: data.score,
    });
  } catch (error: any) {
    console.error('[CAPTCHA Route Error]', error);
    return NextResponse.json(
      { success: false, error: 'Server error during security verification.' },
      { status: 500 }
    );
  }
}
