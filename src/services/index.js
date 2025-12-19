const cloudinary = require("../config/cloud");

class ContentService {
  constructor(contentRepository) {
    this.contentRepository = contentRepository;
  }
  async fetchContent() {
    return await this.contentRepository.fetchContent();
  }

  async addProject(projectData, file) {
    if (!file || !file.buffer) {
      throw new Error("File buffer missing");
    }

    const imageUrl = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "projects" }, (err, result) => {
          if (err) reject(err);
          else resolve(result.secure_url);
        })
        .end(file.buffer);
    });
    return await this.contentRepository.addProject({
      title: projectData.title,
      description: projectData.description,
      contentStatus: projectData.contentStatus,
      media: imageUrl,
    });
  }

  async saveContactForm(contactData) {
    return await this.contentRepository.saveContactForm(contactData);
  }

  async updateContent(contentData) {
    return await this.contentRepository.editProject(contentData._id, contentData);
  }

  async deleteContent(contentId) {
    return await this.contentRepository.deleteProject(contentId);
  }

  async fetchContactSubmissions() {
    return await this.contentRepository.fetchContactSubmissions();
  }
}

module.exports = ContentService;
