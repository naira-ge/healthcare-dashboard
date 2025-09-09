/**
 * Patient Domain Service
 * Contains business logic that doesn't belong to a single entity
 */

import { Patient } from '../entities/Patient';
import { MedicalCondition } from '../../medical/value-objects/MedicalCondition';
import { BloodType } from '../../medical/value-objects/BloodType';
import { PatientStatus } from '../value-objects/PatientStatus';

export interface MedicationInteraction {
  medication1: string;
  medication2: string;
  severity: 'minor' | 'moderate' | 'major';
  description: string;
}

export interface AllergyConflict {
  allergen: string;
  medication: string;
  severity: 'mild' | 'moderate' | 'severe';
  recommendation: string;
}

export class PatientDomainService {
  /**
   * Check for drug interactions based on patient's current medications and allergies
   */
  static checkMedicationSafety(
    patient: Patient,
    newMedication: string,
    knownInteractions: MedicationInteraction[] = []
  ): {
    isContraindicated: boolean;
    allergyConflicts: AllergyConflict[];
    drugInteractions: MedicationInteraction[];
    recommendations: string[];
  } {
    const allergyConflicts: AllergyConflict[] = [];
    const drugInteractions: MedicationInteraction[] = [];
    const recommendations: string[] = [];

    // Check for allergy conflicts
    patient.allergies.forEach((allergy) => {
      if (newMedication.toLowerCase().includes(allergy.toLowerCase())) {
        allergyConflicts.push({
          allergen: allergy,
          medication: newMedication,
          severity: 'severe',
          recommendation: `CONTRAINDICATED: Patient is allergic to ${allergy}`
        });
      }
    });

    // Check for drug interactions (simplified - in real system would use medical database)
    const currentMedications = []; // Would extract from patient's medical records
    knownInteractions.forEach((interaction) => {
      const hasFirstMed = currentMedications.some((med) =>
        med.toLowerCase().includes(interaction.medication1.toLowerCase())
      );
      const hasSecondMed = newMedication
        .toLowerCase()
        .includes(interaction.medication2.toLowerCase());

      if (hasFirstMed && hasSecondMed) {
        drugInteractions.push(interaction);
      }
    });

    // Generate recommendations
    if (patient.age >= 65) {
      recommendations.push('Consider reduced dosage for elderly patient');
    }

    if (patient.isCritical) {
      recommendations.push('Monitor closely due to critical patient status');
    }

    const isContraindicated =
      allergyConflicts.some((conflict) => conflict.severity === 'severe') ||
      drugInteractions.some((interaction) => interaction.severity === 'major');

    return {
      isContraindicated,
      allergyConflicts,
      drugInteractions,
      recommendations
    };
  }

  /**
   * Determine appropriate care level based on patient conditions and status
   */
  static determineCareLevel(patient: Patient): {
    level: 'outpatient' | 'observation' | 'inpatient' | 'icu';
    reasoning: string[];
    requiredStaffType: 'nurse' | 'doctor' | 'specialist';
  } {
    const reasoning: string[] = [];
    let level: 'outpatient' | 'observation' | 'inpatient' | 'icu' =
      'outpatient';
    let requiredStaffType: 'nurse' | 'doctor' | 'specialist' = 'nurse';

    // Check critical status
    if (patient.isCritical) {
      level = 'icu';
      requiredStaffType = 'doctor';
      reasoning.push('Patient has critical status');
    }

    // Check for critical conditions
    if (patient.hasCriticalConditions) {
      if (level === 'outpatient') {
        level = 'inpatient';
      }
      requiredStaffType = 'doctor';
      reasoning.push('Patient has critical medical conditions');
    }

    // Age-based considerations
    if (patient.age >= 80 && patient.hasActiveConditions) {
      if (level === 'outpatient') {
        level = 'observation';
      }
      reasoning.push(
        'Elderly patient with active conditions requires closer monitoring'
      );
    }

    // Minor considerations
    if (patient.isMinor && level !== 'outpatient') {
      requiredStaffType = 'specialist';
      reasoning.push('Pediatric patient requires specialized care');
    }

    return { level, reasoning, requiredStaffType };
  }

  /**
   * Calculate risk score for patient prioritization
   */
  static calculateRiskScore(patient: Patient): {
    score: number;
    factors: { factor: string; weight: number; description: string }[];
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
  } {
    const factors: { factor: string; weight: number; description: string }[] =
      [];
    let score = 0;

    // Status-based scoring
    if (patient.isCritical) {
      score += 50;
      factors.push({
        factor: 'Critical Status',
        weight: 50,
        description: 'Patient has critical status requiring immediate attention'
      });
    }

    // Age-based scoring
    if (patient.age >= 80) {
      score += 20;
      factors.push({
        factor: 'Advanced Age',
        weight: 20,
        description: 'Patient is 80+ years old'
      });
    } else if (patient.age < 2) {
      score += 15;
      factors.push({
        factor: 'Infant',
        weight: 15,
        description: 'Patient is under 2 years old'
      });
    }

    // Condition-based scoring
    const criticalConditions = patient.conditions.filter((c) => c.isCritical);
    if (criticalConditions.length > 0) {
      const weight = criticalConditions.length * 15;
      score += weight;
      factors.push({
        factor: 'Critical Conditions',
        weight,
        description: `Patient has ${criticalConditions.length} critical condition(s)`
      });
    }

    const activeConditions = patient.conditions.filter((c) => c.isActive);
    if (activeConditions.length >= 3) {
      score += 10;
      factors.push({
        factor: 'Multiple Active Conditions',
        weight: 10,
        description: `Patient has ${activeConditions.length} active conditions`
      });
    }

    // Allergy-based scoring
    if (patient.allergies.length >= 5) {
      score += 5;
      factors.push({
        factor: 'Multiple Allergies',
        weight: 5,
        description: `Patient has ${patient.allergies.length} known allergies`
      });
    }

    // Determine risk level
    let riskLevel: 'low' | 'medium' | 'high' | 'critical';
    if (score >= 50) riskLevel = 'critical';
    else if (score >= 30) riskLevel = 'high';
    else if (score >= 15) riskLevel = 'medium';
    else riskLevel = 'low';

    return { score, factors, riskLevel };
  }

  /**
   * Check if patient is eligible for specific procedures or treatments
   */
  static checkTreatmentEligibility(
    patient: Patient,
    treatmentType: string
  ): {
    eligible: boolean;
    contraindications: string[];
    requirements: string[];
    approvalNeeded: boolean;
  } {
    const contraindications: string[] = [];
    const requirements: string[] = [];
    let eligible = true;
    let approvalNeeded = false;

    // General eligibility checks
    if (!patient.isActive) {
      contraindications.push('Patient must have active status');
      eligible = false;
    }

    // Age-specific checks
    if (patient.isMinor) {
      requirements.push('Parental/guardian consent required');
      approvalNeeded = true;
    }

    if (patient.age >= 65) {
      requirements.push('Geriatric assessment recommended');
      approvalNeeded = true;
    }

    // Condition-specific checks
    if (patient.isCritical) {
      requirements.push('Critical care team consultation required');
      approvalNeeded = true;
    }

    // Insurance validation
    if (!patient.insurance) {
      requirements.push('Insurance verification needed');
    }

    return {
      eligible,
      contraindications,
      requirements,
      approvalNeeded
    };
  }

  /**
   * Generate patient care recommendations
   */
  static generateCareRecommendations(patient: Patient): {
    immediate: string[];
    shortTerm: string[];
    longTerm: string[];
    preventive: string[];
  } {
    const immediate: string[] = [];
    const shortTerm: string[] = [];
    const longTerm: string[] = [];
    const preventive: string[] = [];

    // Immediate actions for critical patients
    if (patient.isCritical) {
      immediate.push('Assign to critical care team');
      immediate.push('Continuous monitoring required');
    }

    if (patient.requiresImmediateAttention) {
      immediate.push('Priority assessment needed');
    }

    // Short-term care planning
    if (patient.hasActiveConditions) {
      shortTerm.push('Review current treatment plan');
      shortTerm.push('Monitor condition progression');
    }

    // Long-term care for chronic conditions
    const chronicConditions = patient.conditions.filter((c) => c.isChronic);
    if (chronicConditions.length > 0) {
      longTerm.push('Chronic disease management program enrollment');
      longTerm.push('Regular specialist consultations');
    }

    // Preventive care recommendations
    if (patient.age >= 50) {
      preventive.push('Annual comprehensive health screening');
    }

    if (patient.age >= 65) {
      preventive.push('Geriatric wellness assessment');
      preventive.push('Fall risk evaluation');
    }

    if (patient.isMinor) {
      preventive.push('Age-appropriate vaccination schedule review');
      preventive.push('Developmental milestone assessment');
    }

    return { immediate, shortTerm, longTerm, preventive };
  }
}
