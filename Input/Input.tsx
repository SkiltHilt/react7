import { useState, type ChangeEventHandler } from "react"

interface Input{
    value: any, 
    onChange: ChangeEventHandler
}
interface text{
    text: any
}

export function InputParentComponent(){
    const [valueText , setValueText] = useState('')

    const handleChange = (event: any)=> setValueText(event.target.value)
    
    return(
        <div>
            <InputField value={valueText} onChange={handleChange}/>
            <Preview text={valueText}/>
        </div>
    )
}

function InputField({value, onChange}: Input){
    return(
        <input type="text" value={value} onChange={onChange}/>
    )
}
function Preview({text}: text){
    return(
        <h1>Значение: {text}</h1>
    )
}

