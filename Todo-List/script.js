let today = [];
let future = [];
let complete = [];

let taskDetails = document.querySelector('.task-details');
let date = document.querySelector('.date');
let priority = document.getElementById('priority');
let addBtn = document.getElementById('add-btn');

function sortedPriority(task){
    return task.sort((a,b)=> {
        const orderPriority = {high: 3, medium: 2, low: 1};
        return orderPriority[b.priority] - orderPriority[a.priority];
    })
}

function capitalizeFirstLetter(string){
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function updateLocalStorage(){
    const todoList = today.concat(future).concat(complete);
    localStorage.setItem('todoList', JSON.stringify(todoList));
}

function retriveFromLocalStorage(){
    const storedData = localStorage.getItem('todoList');
    if(storedData){
        const storedTodoList = JSON.parse(storedData);

        const todayDate = new Date();
        todayDate.setHours(0, 0, 0, 0);
        today = [];
        future = [];
        complete = [];

        storedTodoList.forEach(item => {
            const itemDate = new Date(item.date);
            itemDate.setHours(0, 0, 0, 0);
            if(!item.complete && itemDate.getTime() === todayDate.getTime()){
                today.push(item);
            }else if(!item.complete && itemDate.getTime() > todayDate.getTime()){
                future.push(item);
            }else if(item.complete){
                complete.push(item);
            }
        });
    }
}

window.addEventListener('load', function(){
    retriveFromLocalStorage();
    renderTodo();
})

addBtn.addEventListener('click', function(){
    let selectedDate = new Date(date.value);
    let todayDate = new Date();
     selectedDate.setHours(0, 0, 0, 0);
     todayDate.setHours(0, 0, 0, 0);

     if(taskDetails.value === '' || date.value === '' || priority.value === ''){
        alert('please enter all the details');
     }else if(selectedDate.getTime() > todayDate.getTime()){
        let newData = {name: taskDetails.value, date: selectedDate, priority: priority.value, complete: false};
        future.push(newData);
        renderTodo();
     }else if(selectedDate.getTime() === todayDate.getTime()){
        let newData = {name: taskDetails.value, date: selectedDate, priority: priority.value, complete: false};
        today.push(newData);
        renderTodo();
     }else{
        alert('You can not enter past Date');
     }
     updateLocalStorage();
})

function renderTodo(){
    let boxContainer1 = document.querySelector('.box-container-1');
    let boxContainer2 = document.querySelector('.box-container-2');
    let boxContainer3 = document.querySelector('.box-container-3');

    boxContainer1.innerHTML = '';
    boxContainer2.innerHTML = '';
    boxContainer3.innerHTML = '';

    const sortedToday = sortedPriority(today);
    const sortedFuture = sortedPriority(future);
    const sortedComplete = sortedPriority(complete);

    let todayid = 0;
    let futureid = 0;
    let completeid = 0;

    sortedToday.forEach(item => {
        todayid++;

        boxContainer1.innerHTML += `
         <div class="box_body1">
           <div class="body_item1">
                    <p class="normal_text1">
                        ${todayid}. ${item.name}
                    </p>
                </div>
                <div class="body_item2">
                    <p class="normal_text1">
                        ${formatDate(item.date)}
                    </p>
                </div>
                <div class="body_item3">
                    <p class="normal_text1">
                    ${capitalizeFirstLetter(item.priority)}
                    </p>
                </div>
                <div class="body_item4">
                    <img src="images/check-circle 1.png" alt="circle-img" class="complete" data-task-type="today" data-task-index-today="${todayid - 1}"data-task-type="today" data-task-index-today="${todayid - 1}">
                    <img src="images/trash 1.png" alt="trash-img" class="delete" class="delete" data-task-type="today" data-task-index-today="${todayid - 1}">
                </div>
         </div> 
        `;
    });

    sortedFuture.forEach(item =>{
        futureid++;
        boxContainer2.innerHTML += `
         <div class="box_body1">
            <div class="body_item1">
                    <p class="normal_text1">
                        ${futureid}. ${item.name}
                    </p>
                </div>
                <div class="body_item2">
                    <p class="normal_text1">
                        ${formatDate(item.date)}
                    </p>
                </div>
                <div class="body_item3">
                    <p class="normal_text1">
                    ${capitalizeFirstLetter(item.priority)}
                    </p>
                </div>
                <div class="body_item4">
                    <img src="images/check-circle 1.png" alt="circle-img" class="complete" data-task-type="future" data-task-index-future="${futureid - 1}">
                    <img src="images/trash 1.png" alt="trash-img" class="delete" class="delete" data-task-type="future" data-task-index-future="${futureid - 1}">
                </div>
         </div>  
        `;
    });

    sortedComplete.forEach(item  =>{
        completeid++;
        boxContainer3.innerHTML += `
         <div class="box_body2">
            <div class="body_item1">
                    <p class="normal_text2">
                        ${completeid}.${item.name}
                    </p>
                </div>
                <div class="body_item2">
                    <p class="normal_text2">
                        ${formatDate(item.date)}
                    </p>
                </div>
                <div class="body_item3">
                    <p class="normal_text2">
                        ${capitalizeFirstLetter(item.priority)}
                    </p>
                </div>
                <div class="body_item4">
                    <img src="images/2.png" alt="trash-img" class="colored-image delete" data-task-type="complete" data-task-index-complete="${completeid - 1}">
                </div>
         </div>
        `;
    });

    let completeBtn = document.querySelectorAll('.complete');

    completeBtn.forEach(button => {
        button.addEventListener('click', function(){
            let taskType = this.getAttribute('data-task-type');
            let taskIndexToday = parseInt(this.getAttribute('data-task-index-today'));
            let taskIndexFuture = parseInt(this.getAttribute('data-task-index-future'));

            if(taskType === 'today'){
                let dataPushed = today.splice(taskIndexToday, 1)[0];
                dataPushed.complete = true;
                complete.push(dataPushed);
            }else if(taskType === 'future'){
                let dataPushed = future.splice(taskIndexFuture, 1)[0];
                dataPushed.complete = true;
                complete.push(dataPushed);
            }
            renderTodo();
            updateLocalStorage();
    })
  })

  let deleteBtn = document.querySelectorAll('.delete');
  deleteBtn.forEach(button =>{
    button.addEventListener('click', function(){
        let taskType = this.getAttribute('data-task-type');
        let taskIndexToday = parseInt(this.getAttribute('data-task-index-today'));
        let taskIndexFuture = parseInt(this.getAttribute('data-task-index-future'));
        let taskIndexComplete = parseInt(this.getAttribute('data-task-index-complete'));

        if(taskType === 'today'){
            today.splice(taskIndexToday, 1);
        }else if(taskType === 'future'){
            future.splice(taskIndexFuture, 1);
        }else if(taskType === 'complete'){
            complete.splice(taskIndexComplete, 1)
        }
        renderTodo();
        updateLocalStorage();
    })
  })
}

function formatDate(dateString){
    const date = new Date(dateString);
    if(isNaN(date.getTime())){
        return '';
    }
    return date.toLocaleDateString('en-GB');
}