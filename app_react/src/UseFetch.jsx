import { useState, useEffect } from 'react';

function UseFetch(url) {
  const [data, setData] = useState([]);
  const [loading,setLoading]=useState(true)

  useEffect(() => {
    setLoading(true)
    fetch(url).then(res=>res.json()).then((res)=>{
        setData(res);
    })
    .finally(()=>setLoading(false));
  },[url]);

  return {data,loading}
   
}

export default UseFetch;
