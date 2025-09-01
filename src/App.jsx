import React, {useEffect, useState} from 'react';
import axios from "axios";
import Text from "./components/text.jsx";

const App = () => {
    const [paras, setParas] = useState(0)
    const [html, setHtml] = useState(false)
    const [text, setText] = useState('')
    useEffect(() => {
        const getText = async () => {
            const res = await axios.get(`http://hipsum.co/api/?type=hipster-centric&paras=${paras}&html=${html}`)
            const data = res.data
            setText(data)
        }
        if (paras>0) getText()
    }, [paras, html])
    return (
        <div className="min-h-screen flex flex-col m-0 p-10 bg-purple-700">
            <h1 className="text-3xl font-extrabold text-center m-4">Text Generator</h1>
            <div className="flex justify-between items-center w-[250px]">
                <input type="number" className="px-3 py-2 m-2 bg-gray-100 rounded-lg shadow-md" value={paras}
                       onChange={e => setParas(Number(e.target.value))} placeholder="paras"/>
                <input type="checkbox" className="" checked={html}
                       onChange={e => setHtml(e.target.checked)} placeholder="html"/>
            </div>
            <Text text={text}/>
        </div>
    );
};

export default App;