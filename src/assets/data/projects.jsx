const projects = [
    {
        "title": "Spring Flow",
        "desc": "Converts visual ERD diagram into Spring Boot application",
        "img": "https://github.com/user-attachments/assets/a28a6a31-6ea9-4888-bf0e-2435774b6bd3",
        "score": 4.5,
        "note": "I worked on this project extensively and I love how it turned out at the end. However, there is still room to improve this project further :)",
        "link": "",
        "tech_stack": [
            "react",
            "html",
            "css",
            "js",
            "spring"
        ]
    },
    {
        "title": "Atomic Question",
        "desc": "Party game online with friends",
        "img": "atomicquestionPng",
        "score": 2.0,
        "note": "I like the game but we vibe coded so i don't feel any connection to it :p",
        "link": "",
        "tech_stack": [
            "react",
            "html",
            "css",
            "js",
            "fb"
        ]
    },
    {
        "title": "Attendance System",
        "desc": "a full attendance system with recording, auditing, reviewing, and exporting the attendance of an organization",
        "img": "attendancesystemPng",
        "score": 4.1,
        "note": "This was my first fullstack application so even though I love how it turned out it has a lot of spaghetti.",
        "link": "",
        "tech_stack": [
            "ci",
            "php",
            "html",
            "css",
            "js",
            "mysql"
        ]
    },
    {
        "title": "Letters Game",
        "desc": "It's a game of questions where the answers start with the chosen letter.",
        "img": "lettersgamePng",
        "score": 3.5,
        "note": "I enjoyed making it and hosting it for my friends, but the ui is questionable, and the questions are not the best.",
        "link": "",
        "tech_stack": [
            "ci",
            "php",
            "js",
            "html",
            "css",
            "mysql"
        ]
    },
    {
        "title": "Friends Feud",
        "desc": "A remake of Family Feud",
        "img": "friendsfeudPng",
        "score": 3.6,
        "note": "It has some questionable design desicions :p but it works !!",
        "link": "",
        "tech_stack": [
            "ci",
            "php",
            "mysql",
            "html",
            "css",
            "js"
        ]
    },
    {
        "title": "Bloggy",
        "desc": "Trying out django for the first time with a blog site project",
        "img": "bloggyPng",
        "score": 3.4,
        "note": "I love the design i came up with, but the idea is too generic.",
        "link": "",
        "tech_stack": [
            "django",
            "html",
            "css",
            "js",
            "sqlite"
        ]
    }
];

function sortByScore(list) {
    const byScore = [...list].sort((a, b) => b.score - a.score);
    return byScore;
}

export default function dataProjects() {
    return sortByScore(projects);
}