class ContentController {
    constructor(contentService) {
        this.contentService = contentService;
    }

    async getContent(req, res) {
        try {
            const content = await this.contentService.fetchContent();
            res.status(200).json(content);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch content' });
        }
    }

    async createProject(req, res) {
        try {
            const projectData = req.body;
            const file = req.file;
            const newProject = await this.contentService.addProject(projectData, file);
            res.status(201).json(newProject);
        } catch (error) {
            res.status(500).json({ error: error.message || 'Failed to create project' });
        }
    }

    async deleteProject(req, res) {
        try {
            const projectId = req.query.id;
            await this.contentService.deleteContent(projectId);
            res.status(200).json({ message: 'Project deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete project' });
        }
    }
    
    async updateProject(req, res) {
        try {
            const contentData = req.body;
            const updatedProject = await this.contentService.updateContent(contentData);
            res.status(200).json(updatedProject);
        } catch (error) {
            res.status(500).json({ error: 'Failed to update project' });
        }
    }
    
    async submitContactForm(req, res) {
        try {
            const contactData = req.body;
            await this.contentService.saveContactForm(contactData);
            res.status(200).json({ message: 'Contact form submitted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Failed to submit contact form' });
        }
    }

    async getContactSubmissions(req, res) {
        try {
            const submissions = await this.contentService.fetchContactSubmissions();
            res.status(200).json(submissions);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch contact submissions' });
        }
    }
}

module.exports = ContentController;