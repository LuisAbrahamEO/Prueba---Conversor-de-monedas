 
 const getMondas = async () => {
    try {
        const response = await fetch('https://mindicador.cl/api');
        const data = await response.json();
        let monedas = {dolar: data.dolar.valor, euro: data.euro.valor, uf: data.uf.valor, utm: data.utm.valor};
        return monedas;
    }
    catch (error) {
        console.error('Error de Datos:', error);
        return null;
    }
}
getMondas();

const input = document.getElementById('input');
const result = document.getElementById('result');
const buttomn = document.getElementById('convert');
const tipoMoneda = document.getElementById('tipoMoneda');   

buttomn.addEventListener('click', async () => { 
    const monedas = await getMondas();
    const valor = input.value;
    
 
    const monedaSeleccionada = tipoMoneda.value || 'dolar';
    const valorConvertido = valor / monedas[monedaSeleccionada];
    result.textContent = `El valor convertido es: ${valorConvertido.toFixed(2)} ${monedaSeleccionada}`;
});


async function getchartData () {
    const res = await fetch('https://mindicador.cl/api');
    const indicadores = await res.json();
    
    const labels = ['Dólar', 'Euro', 'UF', 'UTM'];
    const data = {
        labels: labels,
        datasets: [{
            label: 'Tasa de Cambio',
            data: [indicadores.dolar.valor, indicadores.euro.valor, indicadores.uf.valor, indicadores.utm.valor],
            backgroundColor: [
                'rgba(30, 58, 3, 0.2)',
                'rgba(237, 87, 18, 0.2)',
                'rgba(12, 12, 186, 0.2)',
                'rgba(198, 37, 96, 0.2)'
            ],
            borderColor: [
                'rgba(54, 162, 235, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(54, 162, 235, 1)'
            ],
            borderWidth: 1
        }]
    };
    return data;
}

async function crearGrafico() {
    const chartData = await getchartData();
    const ctx = document.getElementById('exchangeChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

crearGrafico();