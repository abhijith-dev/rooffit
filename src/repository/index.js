const Content = require('../models/contents');
const Contact = require('../models/contacts');

class ContentRepository {
    async fetchContent() {
        return await Content.find({});
    }

    async addProject(projectData) {
       const newProject = new Content({
              ...projectData,
       });
       await newProject.save();
       return newProject;
    }

    async editProject(projectId, updatedData) {
        const updatedProject = await Content.findByIdAndUpdate(
            projectId,
            { $set: updatedData },
            { new: true }
        );
        return updatedProject;
    }

    async deleteProject(projectId) {
        await Content.findByIdAndDelete(projectId);
    }

    async saveContactForm(contactData) {
        const newContact = new Contact({
            ...contactData,
        });
        await newContact.save();
        return newContact;
    }

    async fetchContactSubmissions() {
        return await Contact.find({});
    }
}

const contentRepository = new ContentRepository();

module.exports = contentRepository;