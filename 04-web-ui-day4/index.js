

// Using DOM API
//------------------------

const englishBtn = document.querySelector('button.btn-primary');
const spanishBtn = document.querySelector('button.btn-secondary');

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

const top5Btn = document.getElementById('top5-btn');
const top5Todos = document.getElementById('top5-todos');
const progressMessage = document.getElementById('progress-message');

top5Btn.addEventListener('click', async event => {
    const url = "https://jsonplaceholder.typicode.com/todos?_limit=5";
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
        top5Todos.innerHTML = todoRows.join('');
    } catch (error) {
        top5Todos.innerHTML = '<tr><td colspan="3" class="text-center">Failed to load todos</td></tr>';
        console.error('Fetch error:', error);
    }
});