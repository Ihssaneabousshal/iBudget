import {
    BarChart,
    Bar,
    Tooltip,
    XAxis,
    YAxis,
    ResponsiveContainer,
    Label
} from "recharts";





const CustomTooltip = ({active , payload, label}) => {
    if(active && payload?.length){
        return (
            <div className='bg-gray-300 '>
                <span>
                    {label}
                </span>
            </div>
        )
    }return null
}

const options = {
        all : ['savings' , 'essential' , 'discretionary'] , 
        deposit: ['salary' , 'side hustle' , 'other'],
        essential: [ ''] , 
        discretionary: [""]

    }

const CustomTick = ({x,y,payload, data , category})=>{
    const item = data[payload.index]
    
    return(

       <g transform={`translate(${x},${y})`}   >
        <text className="text-md font-bold" textAnchor="middle" fill=""  
              y={20}  dy={10}>
        {item?.percentage}%

      </text>
      
      <text className="text-gray-100 text-sm font-normal" textAnchor="middle" fill=""  
               y={20} dy={30}>
        {item?.name}

      </text>

    </g> 
    )
    
}

const Barg = ({data})=><>
          <ResponsiveContainer width="100%" height="100%">
    
    <BarChart data={data} margin={{ top:20, bottom: 40 }}>
            <Bar  width={40} dataKey="percentage" margin={{ bottom: 60 }} radius={20} background={{fill:'lightgray' , radius: 20}} fill="#001a74" />
            <XAxis  style={{stroke: "transparent" }} tick={<CustomTick data={data}/> } />
             <Tooltip
                    content={<CustomTooltip />}
                    cursor={{ fill: 'transparent' }}
                />
            <YAxis domain={[0, 100]} style={{stroke: "transparent" }} tick={{color: 'black' ,fontSize:'12', fontWeight: 'bold'}}/>
        </BarChart>
    </ResponsiveContainer>
</>

export default Barg