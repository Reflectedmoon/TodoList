import { Todo } from "@/types";

function TodoItem({todo,deleteTodo,toggleTodo}:{todo:Todo,deleteTodo:(id:number)=>void,toggleTodo:(id:number)=>void}) {
  return (
// 修改后
<li style={{textDecoration:todo.completed?'line-through':'none', display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0'}}>
   <span style={{flex: 1}}>{todo.text}</span>
   <button 
     onClick={()=>deleteTodo(todo.id)}
     style={{padding: '4px 8px', marginRight: '8px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}
   >
     删除
   </button>
   <button 
     onClick={()=>toggleTodo(todo.id)}
     style={{padding: '4px 8px', backgroundColor: '#2196f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'}}
   >
     切换
   </button>
</li>
  );
}
export default TodoItem;