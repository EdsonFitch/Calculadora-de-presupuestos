//formating
const usCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const Per = new Intl.NumberFormat("en-US", { style: "percent" });
//Calculate button
function Calculate() {
  // text variables
  let txt = "Tomando en cuenta sus necesidades el costo total del curso es de";
  let txt2 = "El cual puede ser saldado en pagos semanales de ";
  let txt3 = "En pagos quincenales de ";
  let txt4 = "O en pagos mensuales de ";
  let txt5 = "La duración en semanas del curso sería de";
  let txt6 = "Se le ha autorizado un descuento del";
  //extract values from all fields & store values in variables for later use
  //Dropdown Title value
  let crs_ttl = document.querySelector("#select-curso");
  let crs_ttl_value = crs_ttl.options[crs_ttl.selectedIndex].value;
  //Title of the course
  document.getElementById("rslt-tit").innerHTML = crs_ttl_value;
  console.log(crs_ttl_value);
  //Costo por hora value
  let CxH = document.getElementById("costo-hr");
  let CxH_Val = CxH.value;
  console.log(CxH_Val);
  //horas totales del curso value
  let ttl_hrs = document.getElementById("amnt-hrs");
  let ttl_hrsVal = ttl_hrs.value;
  console.log(ttl_hrsVal);
  //Dropdpwn dias por semana value
  let DxW = document.querySelector("#select-dias");
  let DxW_value = DxW.options[DxW.selectedIndex].value;
  console.log(DxW_value);
  //multiply cost x hour by total hours and store total cost
  let ttlCst = CxH_Val * ttl_hrsVal;
  console.log(usCurrency.format(ttlCst));
  //Dropdown descuento value
  let disc = document.querySelector("#select-desc");
  let dV = disc.options[disc.selectedIndex].value;
  console.log(dV);
  //check if there is a discount and apply it to total cost
  if (dV > 0) {
    //divide total hours with hours x week and sotre it in course weeks
    let crs_Drtn = ttl_hrsVal / DxW_value;
    //And the time it will take to complete the course
    document.getElementById("rslt-co-wk").innerHTML = crs_Drtn;
    console.log(crs_Drtn);
    let disc_prc = ttlCst * dV;
    let ttlCstdsc = ttlCst - disc_prc;
    console.log(ttlCstdsc);
    //Total cost
    document.getElementById("rslt-ttl").innerHTML =
      usCurrency.format(ttlCstdsc);
    //divide course weeks with total cost to get cost per week
    let CstxW = ttlCstdsc / crs_Drtn;
    console.log(CstxW);
    //Weekly cost
    document.getElementById("rslt-wk").innerHTML = usCurrency.format(CstxW);
    //multiply cost per week by 2 to get forthnite cost
    let CstFt = CstxW * 2;
    //Forthnite cost
    document.getElementById("rslt-ftnt").innerHTML = usCurrency.format(CstFt);
    console.log(CstFt);
    //multiply cost per week by 4 to get monthly cost
    let CstMo = CstxW * 4;
    //Montly cost
    document.getElementById("rslt-mo").innerHTML = usCurrency.format(CstMo);
    console.log(CstMo);
    //This is text 1
    document.getElementById("txt1").innerHTML = txt;
    //This is text 2
    document.getElementById("txt2").innerHTML = txt2;
    //This is text 3
    document.getElementById("txt3").innerHTML = txt3;
    //This is text 4
    document.getElementById("txt4").innerHTML = txt4;
    //This is text 5
    document.getElementById("txt5").innerHTML = txt5;
    //This is text 6
    document.getElementById("dscnt").innerHTML = txt6;
    document.getElementById("dscnt-ttl").innerHTML = Per.format(dV);
  } else {
    //divide total hours with hours x week and sotre it in course weeks
    let crs_Drtn = ttl_hrsVal / DxW_value;
    console.log(crs_Drtn);
    //And the time it will take to complete the course
    document.getElementById("rslt-co-wk").innerHTML = crs_Drtn;
    let ttlCstdsc = ttlCst;
    console.log(ttlCstdsc);
    //Total cost
    document.getElementById("rslt-ttl").innerHTML =
      usCurrency.format(ttlCstdsc);
    //divide course weeks with total cost to get cost per week
    let CstxW = ttlCstdsc / crs_Drtn;
    console.log(CstxW);
    //Weekly cost
    document.getElementById("rslt-wk").innerHTML = usCurrency.format(CstxW);
    //multiply cost per week by 2 to get forthnite cost
    let CstFt = CstxW * 2;
    console.log(CstFt);
    //Forthnite cost
    document.getElementById("rslt-ftnt").innerHTML = usCurrency.format(CstFt);
    //multiply cost per week by 4 to get monthly cost
    let CstMo = CstxW * 4;
    console.log(CstMo);
    //Montly cost
    document.getElementById("rslt-mo").innerHTML = usCurrency.format(CstMo);
    //This is text1
    document.getElementById("txt1").innerHTML = txt;
    //This is text 2
    document.getElementById("txt2").innerHTML = txt2;
    //This is text 3
    document.getElementById("txt3").innerHTML = txt3;
    //This is text 4
    document.getElementById("txt4").innerHTML = txt4;
    //This is text 5
    document.getElementById("txt5").innerHTML = txt5;
  }
}

//clear button
function clearfields() {
  document.getElementById("select-curso").value = "";
  document.getElementById("costo-hr").value = "";
  document.getElementById("amnt-hrs").value = "";
  document.getElementById("select-dias").value = "";
  document.getElementById("select-desc").value = "";
  document.getElementById("rslt-tit").innerHTML = "";
  document.getElementById("rslt-co-wk").innerHTML = "";
  document.getElementById("rslt-ttl").innerHTML = "";
  document.getElementById("rslt-wk").innerHTML = "";
  document.getElementById("rslt-ftnt").innerHTML = "";
  document.getElementById("rslt-mo").innerHTML = "";
  document.getElementById("txt1").innerHTML = "";
  document.getElementById("txt2").innerHTML = "";
  document.getElementById("txt3").innerHTML = "";
  document.getElementById("txt4").innerHTML = "";
  document.getElementById("txt5").innerHTML = "";
  document.getElementById("dscnt").innerHTML = "";
  document.getElementById("dscnt-ttl").innerHTML = "";
}
