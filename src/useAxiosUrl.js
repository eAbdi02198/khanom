import axios from "axios";
import { useEffect, useState } from "react";

const useAxiosUrl = (url) => {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    axios.get(url).then((res) => {
      setData(res.data);
    });
  }, [url]); // اینجا url رو اضافه کردیم تا هر وقت تغییر کرد دوباره ریکوئست بزنه

  return data; // حتما باید چیزی برگردونه
};

export default useAxiosUrl;
