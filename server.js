// /********************************************************************************
// * BTI325 – Assignment 02
// *
// * I declare that this assignment is my own work in accordance with Seneca's
// * Academic Integrity Policy:
// *
// * https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
// *
// * Name: Janvi Parimal Patel   Student ID: 151727229  Date: 10th October 2024
// *
// *******************************************************************************/










const express = require('express'); 
const path = require('path'); // to help with file paths
const projectData = require("./modules/projects");

const app = express(); 
//app.use(express.static('public'));
const HTTP_PORT = process.env.PORT || 8080; 
// Serve static files from the 'public' folder
app.use(express.static('public'));
app.use(express.static(__dirname+'/public'));

projectData.initialize();
app.listen(HTTP_PORT, () => {
    console.log(`Server is running on http://localhost:${HTTP_PORT}`);
});



// Serve home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '/views/home.html'));
});

// Serve about page
app.get('/about.html', (req, res) => {
    res.sendFile(path.join(__dirname, '/views/about.html'));
});

// Get all projects or filter by sector if 'sector' query parameter is present
app.get('/solutions/projects', (req, res) => {
    const sector = req.query.sector;

    if (sector) {
        // Filter projects by sector
        projectData.getProjectBySector(sector)
            .then(projects => {
                res.send(projects);
            })
            .catch(error => {
                res.status(404).send(`Error fetching projects for sector: ${sector}. Error: ${error}`);
            });
    } else {
        // Return all projects
        projectData.getAllProjects()
            .then(projects => {
                res.send(projects);
            })
            .catch(error => {
                res.status(500).send(`Error fetching all projects: ${error}`);
            });
    }
});

// Get a specific project by ID
app.get('/solutions/projects/:id', (req, res) => {
    const projectId = req.params.id;
    
    projectData.getProjectById(projectId)
        .then(project => {
            if (project) {
                res.send(project);
            } else {
                res.status(404).send(`Project with ID ${projectId} not found.`);
            }
        })
        .catch(error => {
            res.status(404).send(`Error fetching project with ID ${projectId}: ${error}`);
        });
});

// Custom 404 error page
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, '/views/404.html'));
});


