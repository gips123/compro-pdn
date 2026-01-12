import { SecurityPageData } from "./_models";
import { securityData } from "@/fake-db/company/security";

/**
 * Security Service
 */
class SecurityService {
  async getSecurityData(): Promise<SecurityPageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return securityData;
  }

  async getCertifications() {
    const data = await this.getSecurityData();
    return data.certifications;
  }

  async getCompliance() {
    const data = await this.getSecurityData();
    return data.compliance;
  }
}

export const securityService = new SecurityService();

