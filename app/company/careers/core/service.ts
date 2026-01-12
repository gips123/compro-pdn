import { CareersPageData, JobPosting } from "./_models";
import { careersData } from "@/fake-db/company/careers";

/**
 * Careers Service
 */
class CareersService {
  async getCareersData(): Promise<CareersPageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return careersData;
  }

  async getOpenPositions(): Promise<JobPosting[]> {
    const data = await this.getCareersData();
    return data.openPositions;
  }

  async getJobPosting(slug: string): Promise<JobPosting | undefined> {
    const data = await this.getCareersData();
    return data.openPositions.find((job) => job.slug === slug);
  }

  async getJobsByDepartment(department: string): Promise<JobPosting[]> {
    const data = await this.getCareersData();
    return data.openPositions.filter((job) => job.department === department);
  }

  /**
   * Submit job application
   */
  async submitApplication(jobId: string, applicationData: {
    name: string;
    email: string;
    phone: string;
    resume: File;
    coverLetter?: string;
  }): Promise<{ success: boolean; message: string }> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // TODO: Replace with real API call
    console.log("Application submitted:", { jobId, applicationData });

    return {
      success: true,
      message: "Aplikasi Anda berhasil dikirim. Tim HR kami akan menghubungi Anda segera.",
    };
  }
}

export const careersService = new CareersService();

