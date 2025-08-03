import { useRouteError } from "react-router-dom";

const Error = ()=>{
    const err = useRouteError();
    return(
        <div>
            <h1>Failed to fetch the details.Please try again..!</h1>
            <h2>Error status : {err.statusText}</h2>
            <h2>{err.data}</h2>
        </div>
    )
}

export default Error;