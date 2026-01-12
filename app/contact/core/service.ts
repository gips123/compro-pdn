import { ContactPageData, ContactFormData } from "./_models";
import { contactData } from "@/fake-db/contact/data";

/**
 * Contact Service
 * Handles contact page data and form submissions
 */
class ContactService {
  /**
   * Get contact page data
   */
  async getContactData(): Promise<ContactPageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return contactData;
  }

  /**
   * Submit contact form
   * @param formData - Contact form data
   * @returns Promise with submission result
   */
  async submitContactForm(formData: ContactFormData): Promise<{
    success: boolean;
    message: string;
  }> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // TODO: Replace with real API call
    // const response = await fetch('/api/contact', {
    //   method: 'POST',
    //   body: JSON.stringify(formData),
    // });
    // return response.json();

    console.log("Form submitted:", formData);

    return {
      success: true,
      message: "Terima kasih! Tim kami akan segera menghubungi Anda.",
    };
  }
}

export const contactService = new ContactService();

