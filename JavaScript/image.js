// создаем изображение смайлик
// рисуем его относительно точки (0, 0)
function drawSmile(svg) {
    let smile = svg.append("g")
        .style("stroke", "brown")
        .style("stroke-width", 1)
        .style("fill", "brown");
    //тело
    smile.append("polygon") 
        .attr("points", "45,-10 80,-30 80,30 45,10")
        .style("fill", "orange");
    smile.append("polygon") 
        .attr("points", "-25,-20 40,-50 35,-20")
        .style("fill", "orange");
    smile.append("ellipse") 
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("rx", 55)
        .attr("ry", 30)
        .style("fill", "yellow");
    smile.append("circle") 
        .attr("cx",-30)
        .attr("cy", -3)
        .attr("r", 7)
        .style("fill", "white");
    smile.append("circle") 
        .attr("cx",-32)
        .attr("cy", -4)
        .attr("r", 3)
        .style("stroke", "none")
        .style("fill", "black");
    let arc = d3.arc()
       .innerRadius(30)
       .outerRadius(30);    
    smile.append("path")
       .attr("d", arc({startAngle:  -Math.PI /3 , endAngle: Math.PI/3 }))
       .style("stroke", "brown")
       .attr("transform", "translate(-40, 0) rotate(90) ");
    smile.append("polygon") 
        .attr("points", "-13,15 -11,8 0,25 -5,35")
        .style("fill", "orange");
    let arc2 = d3.arc()
       .innerRadius(30)
       .outerRadius(30);    
    smile.append("path")
       .attr("d", arc2({startAngle:  -Math.PI /6 , endAngle: 0 }))
       .style("stroke", "brown")
       .attr("transform", "translate(-40, -10) rotate(180)");

     return smile  
}   