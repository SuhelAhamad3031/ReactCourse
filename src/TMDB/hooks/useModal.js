import React, { useCallback, useState } from 'react'

const useModal = () => {
    const[isOpen,setIsOpen] = useState(false)

    const handleOpen = useCallback(()=>{
        setIsOpen(true)
    })

    const handleClose = useCallback(()=>{
        setIsOpen(false)
    })

    function handleToggle(){
        setIsOpen(prev=>!prev)
    }

  return {isOpen,handleOpen,handleClose,handleToggle}
}

export default useModal