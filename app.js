const STORAGE_KEY = 'todos_v1'
let todos = []
let filter = 'all'

function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}

function load(){
  try{todos = JSON.parse(localStorage.getItem(STORAGE_KEY))||[]}catch(e){todos=[]}
}

function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(todos))}

function addTodo(text){
  const t = {id:uid(),text:text.trim(),completed:false}
  todos.unshift(t)
  save()
  render()
}

function toggleComplete(id){
  const t = todos.find(x=>x.id===id)
  if(t){t.completed=!t.completed;save();render()}
}

function deleteTodo(id){todos = todos.filter(x=>x.id!==id);save();render()}

function updateTodo(id,newText){
  const t = todos.find(x=>x.id===id)
  if(t){t.text=newText.trim();save();render()}
}

function clearCompleted(){todos = todos.filter(t=>!t.completed);save();render()}

function setFilter(f){filter=f;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter===f));render()}

function filtered(){
  if(filter==='active')return todos.filter(t=>!t.completed)
  if(filter==='completed')return todos.filter(t=>t.completed)
  return todos
}

function render(){
  const list = document.getElementById('todo-list')
  list.innerHTML=''
  for(const t of filtered()){
    const li = document.createElement('li')
    li.className = 'todo-item' + (t.completed? ' completed':'')
    li.dataset.id = t.id

    const chk = document.createElement('input')
    chk.type='checkbox'
    chk.checked = t.completed
    chk.addEventListener('change', ()=>toggleComplete(t.id))

    const label = document.createElement('div')
    label.className='todo-label'
    label.textContent = t.text
    label.title = 'Double-click to edit'
    label.addEventListener('dblclick', ()=>startEdit(li,t))

    const actions = document.createElement('div')
    actions.className='todo-actions'

    const del = document.createElement('button')
    del.className='icon-btn'
    del.textContent='Delete'
    del.addEventListener('click', ()=>deleteTodo(t.id))

    actions.appendChild(del)

    li.appendChild(chk)
    li.appendChild(label)
    li.appendChild(actions)
    list.appendChild(li)
  }
  document.getElementById('count').textContent = `${todos.filter(t=>!t.completed).length} items left`;
}

function startEdit(li,t){
  const label = li.querySelector('.todo-label')
  const input = document.createElement('input')
  input.type='text'
  input.value = t.text
  input.className='edit-input'
  li.replaceChild(input,label)
  input.focus()
  input.setSelectionRange(0,input.value.length)

  function finish(){
    const v = input.value.trim()
    if(v) updateTodo(t.id,v)
    else deleteTodo(t.id)
  }

  input.addEventListener('blur', finish)
  input.addEventListener('keydown', (e)=>{
    if(e.key==='Enter') input.blur()
    if(e.key==='Escape') render()
  })
}

function init(){
  load()
  document.getElementById('add-btn').addEventListener('click', ()=>{
    const v = document.getElementById('todo-input').value
    if(v.trim()) {addTodo(v);document.getElementById('todo-input').value=''}
  })
  document.getElementById('todo-input').addEventListener('keydown', (e)=>{if(e.key==='Enter') document.getElementById('add-btn').click()})
  document.getElementById('clear-completed').addEventListener('click', clearCompleted)
  document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click', ()=>setFilter(b.dataset.filter)))
  render()
}

document.addEventListener('DOMContentLoaded', init)
