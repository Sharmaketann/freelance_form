import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { FormData } from '@/types/form';

export async function POST(request: NextRequest) {
  try {
    const formData: Partial<FormData> = await request.json();

    // Validate email configuration
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error('Email configuration missing: SMTP_USER or SMTP_PASS not set');
      return NextResponse.json(
        { error: 'Email configuration is not set up. Please contact the administrator.' },
        { status: 500 }
      );
    }

    if (!process.env.RECIPIENT_EMAIL) {
      console.error('RECIPIENT_EMAIL not set in environment variables');
      return NextResponse.json(
        { error: 'Recipient email is not configured. Please contact the administrator.' },
        { status: 500 }
      );
    }

    console.log('Sending email to:', process.env.RECIPIENT_EMAIL);

    // Configure your email settings here
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Format the email content
    const emailContent = formatFormData(formData);

    // Send email to agency
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.RECIPIENT_EMAIL,
      subject: `New Project Briefing: ${formData.clientInfo?.companyName || 'Unknown Company'}`,
      html: emailContent,
      replyTo: formData.clientInfo?.email,
    });

    // Optionally send a confirmation email to the client
    if (formData.clientInfo?.email) {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: formData.clientInfo.email,
        subject: 'Thank you for your project briefing',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">Thank You for Submitting Your Project Briefing!</h2>
            <p>Hi ${formData.clientInfo.contactName},</p>
            <p>We've received your project briefing and our team is reviewing the details. We'll get back to you within 24 hours.</p>
            <p>In the meantime, if you have any questions or additional information to share, feel free to reply to this email.</p>
            <br>
            <p>Best regards,<br>The Team</p>
          </div>
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error submitting form:', error);

    // Provide more detailed error messages
    let errorMessage = 'Failed to submit form. ';

    if (error.code === 'EAUTH') {
      errorMessage += 'Email authentication failed. Please check your email credentials.';
    } else if (error.code === 'ECONNECTION') {
      errorMessage += 'Could not connect to email server. Please check your network connection.';
    } else if (error.responseCode === 535) {
      errorMessage += 'Invalid email credentials. Please verify your SMTP settings.';
    } else {
      errorMessage += error.message || 'Please try again or contact support.';
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

function formatFormData(data: Partial<FormData>): string {
  let html = `
    <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px;">
      <h1 style="color: #2563eb; border-bottom: 3px solid #2563eb; padding-bottom: 10px;">New Project Briefing</h1>
  `;

  // Client Info
  if (data.clientInfo) {
    html += formatSection('Client Information', [
      { label: 'Company Name', value: data.clientInfo.companyName },
      { label: 'Contact Name', value: data.clientInfo.contactName },
      { label: 'Email', value: data.clientInfo.email },
      { label: 'Phone', value: data.clientInfo.phone },
      { label: 'Website', value: data.clientInfo.website },
      { label: 'Industry', value: data.clientInfo.industry },
      { label: 'Company Size', value: data.clientInfo.companySize },
    ]);
  }

  // Project Overview
  if (data.projectOverview) {
    html += formatSection('Project Overview', [
      { label: 'Primary Objective', value: data.projectOverview.primaryObjective },
      { label: 'Problem Solving', value: data.projectOverview.problemSolving },
      { label: 'Target Audience', value: data.projectOverview.targetAudience },
      { label: 'Expected Impact', value: data.projectOverview.expectedImpact },
      { label: 'New Project or Enhancement', value: data.projectOverview.isNewProject },
      { label: 'Existing Systems', value: data.projectOverview.existingSystems },
      { label: 'Project Prompt', value: data.projectOverview.projectPrompt },
    ]);
  }

  // Scope of Work
  if (data.scopeOfWork) {
    html += formatSection('Scope of Work', [
      { label: 'Core Deliverables', value: data.scopeOfWork.coreDeliverables },
      { label: 'Mandatory Features', value: data.scopeOfWork.mandatoryFeatures },
      { label: 'Project Completion', value: data.scopeOfWork.projectCompletion },
      { label: 'Tech Stack', value: data.scopeOfWork.techStack },
      { label: 'Frameworks', value: data.scopeOfWork.frameworks },
      { label: 'Performance Requirements', value: data.scopeOfWork.performanceRequirements },
      { label: 'Security & Compliance', value: data.scopeOfWork.securityCompliance },
      { label: 'Hosting Environment', value: data.scopeOfWork.hostingEnvironment },
      { label: 'Brand Guidelines', value: data.scopeOfWork.brandGuidelines },
      { label: 'Design Assets', value: data.scopeOfWork.designAssets },
      { label: 'UI/UX Level', value: data.scopeOfWork.uiUxLevel },
      { label: 'Accessibility Standards', value: data.scopeOfWork.accessibilityStandards },
      { label: 'Services Required', value: data.scopeOfWork.servicesRequired?.join(', ') },
    ]);
  }

  // Timeline
  if (data.timeline) {
    html += formatSection('Timeline & Milestones', [
      { label: 'Desired Start Date', value: data.timeline.desiredStartDate },
      { label: 'Deadline', value: data.timeline.deadline },
      { label: 'Critical Dates', value: data.timeline.criticalDates },
      { label: 'Milestones', value: data.timeline.milestones },
      { label: 'MVP Definition', value: data.timeline.mvpDefinition },
      { label: 'Interim Deliverables', value: data.timeline.interimDeliverables },
    ]);
  }

  // Resources
  if (data.resources) {
    html += formatSection('Resources & Collaboration', [
      { label: 'Primary Contact', value: data.resources.primaryContact },
      { label: 'Key Stakeholders', value: data.resources.keyStakeholders },
      { label: 'Other Team Members', value: data.resources.otherTeamMembers },
      { label: 'Approval Process', value: data.resources.approvalProcess },
      { label: 'Access Required', value: data.resources.accessRequired },
      { label: 'Existing Documentation', value: data.resources.existingDocumentation },
      { label: 'Project Management Tools', value: data.resources.projectManagementTools },
      { label: 'Communication Channels', value: Array.isArray(data.resources.communicationChannels) ? data.resources.communicationChannels.join(', ') : data.resources.communicationChannels },
      { label: 'Handover Session', value: data.resources.handoverSession },
      { label: 'Domain Experts', value: data.resources.domainExperts },
    ]);
  }

  // Constraints
  if (data.constraints) {
    html += formatSection('Constraints & Dependencies', [
      { label: 'Tech Limitations', value: data.constraints.techLimitations },
      { label: 'Browser Compatibility', value: data.constraints.browserCompatibility },
      { label: 'Legacy Systems', value: data.constraints.legacySystems },
      { label: 'Data Privacy', value: data.constraints.dataPrivacy },
      { label: 'Budget Range', value: data.constraints.budgetRange },
      { label: 'Budget Flexibility', value: data.constraints.budgetFlexibility },
      { label: 'Cost Constraints', value: data.constraints.costConstraints },
      { label: 'Third Party Vendors', value: data.constraints.thirdPartyVendors },
      { label: 'Team Dependencies', value: data.constraints.teamDependencies },
      { label: 'Regulatory Approvals', value: data.constraints.regulatoryApprovals },
    ]);
  }

  // Quality
  if (data.quality) {
    html += formatSection('Quality & Standards', [
      { label: 'Acceptance Criteria', value: data.quality.acceptanceCriteria },
      { label: 'Testing Methodology', value: Array.isArray(data.quality.testingMethodology) ? data.quality.testingMethodology.join(', ') : data.quality.testingMethodology },
      { label: 'Code Quality Standards', value: data.quality.codeQualityStandards },
      { label: 'Definition of Done', value: data.quality.definitionOfDone },
      { label: 'Code Documentation', value: data.quality.codeDocumentation },
      { label: 'API Documentation', value: data.quality.apiDocumentation },
      { label: 'User Manuals', value: data.quality.userManuals },
      { label: 'Architecture Documentation', value: data.quality.architectureDocumentation },
    ]);
  }

  // Post Launch
  if (data.postLaunch) {
    html += formatSection('Post-Launch Considerations', [
      { label: 'Ongoing Maintenance', value: data.postLaunch.ongoingMaintenance },
      { label: 'Support Model', value: data.postLaunch.supportModel },
      { label: 'Production Support', value: data.postLaunch.productionSupport },
      { label: 'Future Enhancements', value: data.postLaunch.futureEnhancements },
      { label: 'Scalability Plans', value: data.postLaunch.scalabilityPlans },
      { label: 'Upcoming Changes', value: data.postLaunch.upcomingChanges },
    ]);
  }

  // Risk Management
  if (data.riskManagement) {
    html += formatSection('Risk Management', [
      { label: 'Known Risks', value: data.riskManagement.knownRisks },
      { label: 'Dependency Risks', value: data.riskManagement.dependencyRisks },
      { label: 'Contingency Plan', value: data.riskManagement.contingencyPlan },
      { label: 'Success Metrics', value: data.riskManagement.successMetrics },
      { label: 'KPIs', value: data.riskManagement.kpis },
      { label: 'Must-Have vs Nice-to-Have', value: data.riskManagement.mustHaveVsNiceToHave },
    ]);
  }

  // Legal & Compliance
  if (data.legalCompliance) {
    html += formatSection('Legal & Compliance', [
      { label: 'IP Ownership', value: data.legalCompliance.ipOwnership },
      { label: 'Licensing Restrictions', value: data.legalCompliance.licensingRestrictions },
      { label: 'NDA Requirements', value: data.legalCompliance.ndaRequirements },
      { label: 'Industry Regulations', value: data.legalCompliance.industryRegulations },
      { label: 'Data Protection Laws', value: Array.isArray(data.legalCompliance.dataProtectionLaws) ? data.legalCompliance.dataProtectionLaws.join(', ') : data.legalCompliance.dataProtectionLaws },
      { label: 'Audit Requirements', value: data.legalCompliance.auditRequirements },
    ]);
  }

  // Additional Info
  if (data.additionalInfo) {
    html += formatSection('Additional Information', [
      { label: 'Competitor References', value: data.additionalInfo.competitorReferences },
      { label: 'Case Studies', value: data.additionalInfo.caseStudies },
      { label: 'Success Definition', value: data.additionalInfo.successDefinition },
      { label: 'Primary Concerns', value: data.additionalInfo.primaryConcerns },
      { label: 'Failure Factors', value: data.additionalInfo.failureFactors },
      { label: 'Additional Notes', value: data.additionalInfo.additionalNotes },
    ]);
  }

  html += '</div>';
  return html;
}

function formatSection(title: string, fields: Array<{ label: string; value?: string | string[] }>): string {
  let html = `
    <div style="margin-top: 30px;">
      <h2 style="color: #1e40af; font-size: 20px; border-bottom: 2px solid #ddd; padding-bottom: 8px;">${title}</h2>
      <table style="width: 100%; margin-top: 15px; border-collapse: collapse;">
  `;

  fields.forEach(field => {
    if (field.value) {
      const value = Array.isArray(field.value) ? field.value.join(', ') : field.value;
      html += `
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 12px 8px; font-weight: bold; width: 35%; vertical-align: top; color: #555;">
            ${field.label}:
          </td>
          <td style="padding: 12px 8px; color: #333; white-space: pre-wrap;">
            ${value}
          </td>
        </tr>
      `;
    }
  });

  html += '</table></div>';
  return html;
}
