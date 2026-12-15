import reactSvg from '../img/react.svg'
import codeigniterSvg from '../img/codeigniter.svg'
import springSvg from '../img/spring.svg'
import javaSvg from '../img/java.svg'
import phpSvg from '../img/php.svg'
import pythonSvg from '../img/python.svg'
import htmlSvg from '../img/html.svg'
import cssSvg from '../img/css.svg'
import jsSvg from '../img/js.svg'
import mysqlSvg from '../img/mysql.svg'
import djangoSvg from '../img/django.svg'
import junitSvg from '../img/junit.svg'
import Svg from '../img/nothing.svg'

const techItems = [
    {
        'id': 'react',
        'name': 'React',
        'img': reactSvg,
        'score': 85,
    },
    {
        'id': 'spring',
        'name': 'Spring Boot',
        'img': springSvg,
        'score': 50,
    }
    ,
    {
        'id': 'java',
        'name': 'Java',
        'img': javaSvg,
        'score': 90,
    },
    {
        'id': 'php',
        'name': 'PHP',
        'img': phpSvg,
        'score': 91,
    },
    {
        'id': 'ci',
        'name': 'CodeIgniter',
        'img': codeigniterSvg,
        'score': 98,
    },
    {
        'id': 'py',
        'name': 'Python',
        'img': pythonSvg,
        'score': 70,
    },
    {
        'id': 'html',
        'name': 'HTML',
        'img': htmlSvg,
        'score': 30,
    },
    {
        'id': 'css',
        'name': 'CSS',
        'img': cssSvg,
        'score': 30,
    },
    {
        'id': 'js',
        'name': 'Java Script',
        'img': jsSvg,
        'score': 70,
    },
    {
        'id': 'mysql',
        'name': 'MySql',
        'img': mysqlSvg,
        'score': 78,
    },
    {
        'id': 'django',
        'name': 'Django',
        'img': djangoSvg,
        'score': 40,
    },
    {
        'id': 'junit',
        'name': 'JUnit',
        'img': junitSvg,
        'score': 35,
    },
];

function sortByScore(list) {
    const byScore = [...list].sort((a, b) => b.score - a.score);
    return byScore;
}

export default function data(list) {
    if (!list) {
        return sortByScore(techItems);
    }

    if (!Array.isArray(list)) {
        return [];
    }

    let items = [];
    techItems.forEach((tItem) => {
        if (list.find((item) => item === tItem.id)) {
            items.push(tItem);
        }
    })

    return sortByScore(items);
}