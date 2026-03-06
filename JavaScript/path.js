/* массив точек пути будет иметь следующий вид:
  [
    {x: координата, y: координата},
    {x: координата, y: координата},
    ...
  ]
*/

function createPathMyExample() {
    const svg = d3.select("svg")
	const width = svg.attr("width")
	const height = svg.attr("height")
    data = []
    for (let t = 0 ; t <= Math.PI * 2; t += 0.1) {
        data.push(
            {x: 300 - ( 2* 100 *Math.cos(t) + 100 * Math.cos(2*t)),
             y: 300 - ( 2*100 *Math.sin(t) - 100 * Math.sin(2*t))}
        );
    }
    return data
}

const drawPath =(typePath) => {
	// создаем массив точек
	const dataPoints = createPathMyExample();

	const line = d3.line()
		.x((d) => d.x)
		.y((d) => d.y);
    const svg = d3.select("svg")
	// создаем путь на основе массива точек	  
	const path = svg.append('path')
		.attr('d', line(dataPoints))
		.attr('stroke', 'black')
		.attr('fill', 'none');
		
	return path;
}

function translateAlong(path,dataForm) {
    const length = path.getTotalLength();
    return function() {
        return function(t) {
            const {x, y} = path.getPointAtLength(t * length);
            const angle = dataForm.angle.value + (dataForm.angle_finish.value - dataForm.angle.value) * t;
            const m_x = Number(dataForm.m_x.value) + Number(dataForm.m_x_finish.value/dataForm.m_x.value - dataForm.m_x.value/dataForm.m_x.value) * t;
            const m_y = Number(dataForm.m_y.value) + Number(dataForm.m_y_finish.value/dataForm.m_y.value - dataForm.m_y.value/dataForm.m_y.value) * t;
            console.log(m_x, m_y);

            return `translate(${x},${y}) scale(${m_x},${m_y}) rotate(${angle})`;
        }
    }
}