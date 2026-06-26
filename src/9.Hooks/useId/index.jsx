import React, { useId } from 'react'

const App = () => {
  const id1 = useId()
  const id2 = useId()
  return (
    <div id={id1}>
      <div id={id2}>
        useId
      </div>
    </div>
  )
}

export default App