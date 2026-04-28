

import React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const Chart = ({total , completedTask}) => {
  let remaining = total - completedTask
  const isZero =total == 0
  const data = isZero ? [{name:"empty",value:1}]: [
    { name: "completed", value: completedTask },
    { name: "pending Task", value: remaining },
  ];

  const color = isZero ? ["white"]: ["#00cc40", "white"]; 

  return (
    <div style={{ width: "200px", height: "165px" }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={60}
            dataKey="value"
            stroke="none"
            cornerRadius={10}
            startAngle={90}
            endAngle={-270}
          >
            {data.map((curItem, i) => (
              <Cell key={i} fill={color[i]} />
            ))}

            <Tooltip />
          </Pie>

          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="18"
            fontWeight="bold"
            fill="white"
           >
           {completedTask}/ {total}
          </text>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;