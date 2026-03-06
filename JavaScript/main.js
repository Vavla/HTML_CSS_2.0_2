document.addEventListener("DOMContentLoaded", function() {
    const width = 600;
    const height = 600;
    const svg = d3.select("svg")
       .attr("width", width)
	   .attr("height", height) ;
    document.getElementById("drawBtn").addEventListener("click", function() {
        draw(document.querySelector("form"))
    })
    document.getElementById("clearBtn").addEventListener("click", function() {
        svg.selectAll('*').remove();
    })
    document.getElementById("animationBtn").addEventListener("click", function() {
        runAnimation(document.querySelector("form"))
    })
    const animationCheck = document.getElementById("animationCheck");
    const moveCheck = document.getElementById("moveCheck");
    const moveOptions = document.getElementById("moveOptions");
    animationCheck.addEventListener("change", function() {
        if (animationCheck.checked) {
            document.querySelector("select[id='animationOptions']").style.display = 'inline';
            document.getElementById("animationBtn").style.display = 'block';
            document.getElementById("drawBtn").style.display = 'none';
            document.querySelectorAll("label").forEach(item => item.style.display = 'inline');
            document.getElementById("speedAnimation").style.display = 'inline';
        } else {
            document.getElementById("speedAnimation").style.display = 'none';
            document.querySelector('select[id="animationOptions"]').style.display = 'none';
            document.getElementById("animationBtn").style.display = 'none';
            document.getElementById("drawBtn").style.display = 'inline-block';
            document.querySelectorAll("form p:first-child label").forEach(item => item.style.display = 'inline');
            document.querySelector('label[for="cx_finish"]').style.display = 'none';
            document.querySelector('label[for="cy_finish"]').style.display = 'none';
            document.querySelector('label[for="m_y_finish"]').style.display = 'none';
            document.querySelector('label[for="m_x_finish"]').style.display = 'none';
            document.querySelector('label[for="angle_finish"]').style.display = 'none';
            document.querySelector('label[for="moveCheck"]').style.display = 'none';
            document.querySelector("p").childNodes[0].textContent = 'Координаты рисунка';
            moveOptions.style.display = 'none';
            document.querySelectorAll("form p:first-child br").forEach(item => item.style.display = 'inline');
            moveCheck.checked = false;
        }
    })
    moveCheck.addEventListener("change", function() {
        if (moveCheck.checked) {
            document.querySelector("p").childNodes[0].textContent = 'Пути перемещения';
            moveOptions.style.display = 'inline';
            document.querySelectorAll("form p:first-child br").forEach((item,index) => {
                if (index != 0) {
                    item.style.display = 'none';
                }
            }); 
            document.querySelectorAll("form p:first-child label").forEach(item => item.style.display = 'none');
        } else {
            document.querySelector("p").childNodes[0].textContent = 'Координаты рисунка';
            moveOptions.style.display = 'none';
            document.querySelectorAll("form p:first-child br").forEach(item => item.style.display = 'inline');
            document.querySelectorAll("form p:first-child label").forEach(item => item.style.display = 'inline');
        }
    })
})

const draw = (dataForm) => {
    const svg = d3.select("svg")
    let m_w = 1;
    let m_h = 1;
    let angle = 0;
    if (dataForm.m_x.value != "") {
        m_w = dataForm.m_x.value;
        console.log(m_w);
    }
    if (dataForm.m_y.value != "") {
        m_h = dataForm.m_y.value;
        console.log(m_h);
    }
    if (dataForm.angle.value != "") {
        angle = dataForm.angle.value;
        console.log(angle);
    }
    
    let pict = drawSmile(svg);
    console.log(dataForm.cx.value);
    console.log(dataForm.cy.value);
    pict.attr("transform", `translate(${dataForm.cx.value},
                                      ${dataForm.cy.value}) scale(${m_w}, ${m_h}) 
                                      rotate(${Number(angle)})`);
}

const runAnimation = (dataForm) => {
	const svg = d3.select("svg")
    let pict = drawSmile(svg);
    let methodAnimation = d3.easeBounce;
    if (dataForm.animationOptions.value == 'linearOpt') {
        methodAnimation = d3.easeLinear;
    } else if (dataForm.animationOptions.value == 'elasticOpt') {
        methodAnimation = d3.easeElastic;
    }
    if (!dataForm.moveCheck.checked) {
        pict.attr("transform", `translate(${dataForm.cx.value}, ${dataForm.cy.value}) scale(${dataForm.m_x.value}, ${dataForm.m_y.value})  rotate(${dataForm.angle.value})`)
        .transition()
        .duration(dataForm.speedAnimation.value)
        .ease(methodAnimation)
        .attr("transform", `translate(${dataForm.cx_finish.value}, ${dataForm.cy_finish.value}) scale(${dataForm.m_x_finish.value}, ${dataForm.m_y_finish.value})  rotate(${dataForm.angle_finish.value})`);
    } else {
		let path = drawPath(Number(moveOptions.value));	
		pict.attr("transform", `translate(${dataForm.cx.value}, ${dataForm.cy.value}) scale(${dataForm.m_x.value}, ${dataForm.m_y.value})  rotate(${dataForm.angle.value})`)
        .transition()
        .ease(methodAnimation)
        .duration(dataForm.speedAnimation.value)
        .attrTween('transform', translateAlong(path.node(),dataForm));
	}
}