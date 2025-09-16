
export default function TodoInput (props) {
    const {handleAddtodos,todovalue, setTodovalue } = props

return (
    <header>
<input value ={todovalue} onChange={(e) => {
    setTodovalue(e.target.value)
}} placeholder="Enter todo..." />
<button onClick={() => {
handleAddtodos(todovalue)
setTodovalue('')
}}> Add </button>
    </header >
)

}