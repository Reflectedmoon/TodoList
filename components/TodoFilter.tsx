function TodoFilter({setFilter}:{setFilter:(filter:'all'|'active'|'completed')=>void}) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
      <button 
        onClick={()=>setFilter('all')}
        style={{ 
          padding: '6px 12px', 
          backgroundColor: '#f0f0f0', 
          border: '1px solid #ddd', 
          borderRadius: '4px', 
          cursor: 'pointer',
          fontWeight: '500'
        }}
      >
        All
      </button>
      <button 
        onClick={()=>setFilter('active')}
        style={{ 
          padding: '6px 12px', 
          backgroundColor: '#f0f0f0', 
          border: '1px solid #ddd', 
          borderRadius: '4px', 
          cursor: 'pointer',
          fontWeight: '500'
        }}
      >
        Active
      </button>
      <button 
        onClick={()=>setFilter('completed')}
        style={{ 
          padding: '6px 12px', 
          backgroundColor: '#f0f0f0', 
          border: '1px solid #ddd', 
          borderRadius: '4px', 
          cursor: 'pointer',
          fontWeight: '500'
        }}
      >
        Completed
      </button>
    </div>
  );
}
export default TodoFilter;
