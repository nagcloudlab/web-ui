


// Form Management
//------------------------

// const addUserForm = document.getElementById('add-user-form');
// addUserForm.addEventListener('submit', event => {
//     event.preventDefault(); // Prevent the default form submission behavior
//     console.log('Form submitted');
//     const formData = new FormData(event.target); // Form API

//     // validate form data 
//     // firstName is required , min 2 characters , 
//     // lastName is required , min 2 characters
//     // email is required , must be a valid email format

//     const firstName = formData.get('first-name');
//     const lastName = formData.get('last-name');
//     const email = formData.get('email');

//     if (!firstName || firstName.length < 2) {
//         // show error message for first name, below the input field
//         document.getElementById('first-name-error').textContent = 'First name is required and must be at least 2 characters';
//         return;
//     } else {
//         document.getElementById('first-name-error').textContent = '';
//     }
//     if (!lastName || lastName.length < 2) {
//         // show error message for last name, below the input field
//         document.getElementById('last-name-error').textContent = 'Last name is required and must be at least 2 characters';
//         return;
//     } else {
//         document.getElementById('last-name-error').textContent = '';
//     }
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!email || !emailRegex.test(email)) {
//         // show error message for email, below the input field
//         document.getElementById('email-error').textContent = 'Email is required and must be a valid email format';
//         return;
//     } else {
//         document.getElementById('email-error').textContent = '';
//     }

//     const newUser={
//         firstName: formData.get('first-name'),
//         lastName: formData.get('last-name'),
//         email: formData.get('email')
//     }
//     console.log(newUser)
// })



// Using DOM API
//------------------------

const englishBtn = document.querySelector('button.btn-primary.english');
const spanishBtn = document.querySelector('button.btn-secondary.spanish');

const cardBody = document.querySelector('.card-body');

englishBtn.addEventListener('click',event=>{
    cardBody.textContent = 'Hello..';
})

spanishBtn.addEventListener('click',event=>{
    cardBody.textContent = 'Hola..';
})


// Using DOM API + Timer API
//---------------------------

const images=[
    './images/panda-1.jpg',
    './images/panda-2.jpg',
    './images/panda-3.jpg',
    './images/panda-4.jpg',
    './images/panda-5.jpg',
]

const pandaImg = document.getElementById('panda-img');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
stopBtn.disabled = true;

startBtn.addEventListener('click', event => {
    startBtn.disabled = true;
    stopBtn.disabled = false;
    let idx = 0;
    const intervalId = setInterval(() => {
        console.log("tick...")
        pandaImg.src = images[idx];
        idx++;
        if (idx === images.length) {
            idx = 0;
        }
    }, 1000);
    stopBtn.addEventListener('click', event => {
        clearInterval(intervalId);
        startBtn.disabled = false;
        stopBtn.disabled = true;
    });
});



// Using DOM API + XHR(XMLHttpRequest)
//------------------------------------

// const top5Btn = document.getElementById('top5-btn');
// const top5Todos = document.getElementById('top5-todos');
// const progressMessage = document.getElementById('progress-message');

// top5Btn.addEventListener('click', event => {
//     const url="https://jsonplaceholder.typicode.com/todos?_limit=5";
//     const xhr=new XMLHttpRequest();
//     xhr.open("GET",url,true);
//     xhr.send(); // async call
//     progressMessage.textContent = 'Loading...';
//     xhr.onreadystatechange = () => {
//         if (xhr.readyState === 4) {
//             progressMessage.textContent = '';
//             if (xhr.status === 200) {
//                 const todos = JSON.parse(xhr.responseText);
//                 const todoRows = todos.map(todo => {
//                     return `
//                         <tr class="${todo.completed ? 'table-success' : 'table-warning'}">
//                             <td>${todo.id}</td>
//                             <td>${todo.title}</td>
//                             <td>${todo.completed}</td>
//                         </tr>
//                     `;
//                 });
//                 top5Todos.innerHTML = todoRows.join('');
//             } else {
//                 top5Todos.innerHTML = '<tr><td colspan="3" class="text-center">Failed to load todos</td></tr>';
//             }
//         }
//     };
// })




// Using DOM API + Fetch API ( Async/Await )
//------------------------------------------


const limit1Btn = document.getElementById('limit1-btn');
const limit2List = document.getElementById('limit2-list');
const limit3Input = document.getElementById('limit3-input');

const progressMessage = document.getElementById('progress-message');

limit1Btn.addEventListener('click', async event => {
    loadAndRenderTodos(5);
});
limit2List.addEventListener('change', async event => {
    loadAndRenderTodos(event.target.value);
});
limit3Input.addEventListener('input', async event => {
    loadAndRenderTodos(event.target.value);
});
async function loadAndRenderTodos(limit) {
    const url = `https://jsonplaceholder.typicode.com/todos?_limit=${limit}`;
    progressMessage.textContent = 'Loading...';
    try {
        const response = await fetch(url);
        progressMessage.textContent = '';
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const todos = await response.json();
        const todoRows = todos.map(todo => {
            return `
                <tr class="${todo.completed ? 'table-success' : 'table-warning'}">
                    <td>${todo.id}</td>
                    <td>${todo.title}</td>
                    <td>${todo.completed}</td>
                </tr>
            `;
        });
        document.getElementById('top5-todos').innerHTML = todoRows.join(''); // re-create table rows dynamically, every time new data is loaded
    } catch (error) {
        document.getElementById('top5-todos').innerHTML = '<tr><td colspan="3" class="text-center">Failed to load todos</td></tr>';
        console.error('Fetch error:', error);
    }
}

