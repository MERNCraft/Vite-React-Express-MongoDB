/**
 * frontend/src/contexts/index.jsx
 *
 * description
 */


import { APIProvider, APIContext } from './APIContext'
import { RecordsProvider, RecordsContext } from'./RecordsContext'


const Provider = ({ children }) => {
  return (
    <APIProvider>
      <RecordsProvider>
        {children}
      </RecordsProvider>
    </APIProvider>
  )
}


export {
  Provider,
  APIContext,
  RecordsContext
}