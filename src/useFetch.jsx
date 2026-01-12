import { useState, useEffect, useCallback } from 'react'

function useFetch(url){

    const [ data, setData ] = useState(null); // to store the fetch result
    const [ loading, setLoading ] = useState(false); // tells if the request is in progress
    const [ error, setError ] = useState(null); // stores any error message

    const fetchData = useCallback(async ()=>{  // useCallback memoizes fetchData so it does not get recreated on every render
        if(!url) return;

        setLoading(true); // starts loading
        setError(null); // clears the old error 

        try{
            const response = await fetch(url);
            if(!response.ok){
                throw new Error(`HTTP Error: ${response.status}`); // if response fails, throw an error
            }

            const result = await response.json(); // parses JSON if success and saves it in data
            setData(result); // storing the result in data
        }
        catch(err){
            setError(err.message || "Something went wrong");
        }
        finally{
            setLoading(false);  // stops loading
        }
    },[url])

    useEffect(()=>{ // it runs after the component renders
        fetchData();
    }, [fetchData]);  // if the function changes that if if the url changes and react recreates the function then the effect will run again

    return {
        data, 
        loading, 
        error
    }
}

export default useFetch