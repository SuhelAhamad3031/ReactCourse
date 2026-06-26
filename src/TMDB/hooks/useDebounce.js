import React,{useState,useEffect} from 'react'

const useDebounce = ({search}) => {
    
    const[debouncevalue,setDebounceValue] = useState("")

    useEffect(()=>{
            const timer = setTimeout(()=>{
                setDebounceValue(search)
            },2000)
            return ()=>{
                clearTimeout(timer)
            }
        },[search])

  return {debouncevalue}
}

export default useDebounce