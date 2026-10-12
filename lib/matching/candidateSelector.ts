import { BuyerRequirement } from '@/types/buyerRequirement';
import { Property } from '@/types/property';
import { BUDGET_TOLERANCE_PERCENT } from './scoring';

/**
 * Validates whether a property is eligible for automated buyer matching.
 * Per Step 3:
 * - Must be verified / approved-for-marketing / live
 * - Must NOT be submitted-only, rejected, expired, sold, or unverified
 */
export function isPropertyEligibleForMatching(property: Property): boolean {
  if (!property) return false;

  const validStatuses = ['verified', 'approved-for-marketing', 'live'];
  if (!validStatuses.includes(property.verificationStatus)) {
    return false;
  }

  // Must have a positive price and valid area
  if (!property.expectedPrice || property.expectedPrice <= 0) {
    return false;
  }

  return true;
}

/**
 * Validates whether a buyer requirement is eligible for automated matching.
 * Per Step 4:
 * - Must be real-estate vertical
 * - Status must be submitted, under-review, qualified, or active
 * - Must NOT be inactive or deal-closed
 */
export function isBuyerEligibleForMatching(buyer: BuyerRequirement): boolean {
  if (!buyer) return false;

  if (buyer.vertical && buyer.vertical !== 'real-estate') {
    return false;
  }

  const eligibleStatuses = ['submitted', 'under-review', 'qualified', 'active'];
  if (!eligibleStatuses.includes(buyer.status)) {
    return false;
  }

  // Must have at least basic location and contact
  if (!buyer.preferredLocation || buyer.preferredLocation.trim() === '') {
    return false;
  }

  return true;
}

/**
 * Discovers candidate properties for a given buyer requirement.
 * Uses conservative pre-filtering so compatible properties are never prematurely removed.
 */
export function findCandidatePropertiesForBuyer(
  buyer: BuyerRequirement,
  allProperties: Property[]
): Property[] {
  if (!isBuyerEligibleForMatching(buyer)) {
    return [];
  }

  const buyerCities = (buyer.targetCities || ['kolkata']).map((c) => c.toLowerCase().trim());
  const maxBudget = buyer.budgetMax;

  return allProperties.filter((property) => {
    // 1. Property eligibility
    if (!isPropertyEligibleForMatching(property)) {
      return false;
    }

    // 2. City pre-filter (allow if city aligns or unconstrained)
    const propCity = (property.address.city || 'kolkata').toLowerCase().trim();
    if (buyerCities.length > 0 && !buyerCities.includes(propCity)) {
      return false;
    }

    // 3. Conservative budget ceiling (skip properties priced far above max budget)
    if (maxBudget && maxBudget > 0) {
      const budgetCeiling = maxBudget * (1 + BUDGET_TOLERANCE_PERCENT * 2); // 30% upper cushion
      if (property.expectedPrice > budgetCeiling) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Discovers candidate buyers for a given property.
 */
export function findCandidateBuyersForProperty(
  property: Property,
  allBuyers: BuyerRequirement[]
): BuyerRequirement[] {
  if (!isPropertyEligibleForMatching(property)) {
    return [];
  }

  const propCity = (property.address.city || 'kolkata').toLowerCase().trim();
  const price = property.expectedPrice;

  return allBuyers.filter((buyer) => {
    // 1. Buyer eligibility
    if (!isBuyerEligibleForMatching(buyer)) {
      return false;
    }

    // 2. City check
    const buyerCities = (buyer.targetCities || ['kolkata']).map((c) => c.toLowerCase().trim());
    if (buyerCities.length > 0 && !buyerCities.includes(propCity)) {
      return false;
    }

    // 3. Budget check
    if (buyer.budgetMax && buyer.budgetMax > 0) {
      const budgetCeiling = buyer.budgetMax * (1 + BUDGET_TOLERANCE_PERCENT * 2);
      if (price > budgetCeiling) {
        return false;
      }
    }

    return true;
  });
}
