

    <script>
            <link rel="stylesheet" href="estilos.css" />
        const listaAutos = [];

        function agregarAuto() {
            const marca = document.getElementById('marca').value.trim();
            const modelo = document.getElementById('modelo').value.trim();
            const anio = document.getElementById('anio').value;

            if(marca === "" || modelo === "" || anio === "") {
                alert("Por favor, completa todos los campos.");
                return;
            }

            const auto = {
                marca: marca,
                modelo: modelo,
                anio: parseInt(anio)
            };

            listaAutos.push(auto);
            mostrarAutos();

            // Limpiar campos
            document.getElementById('marca').value = "";
            document.getElementById('modelo').value = "";
            document.getElementById('anio').value = "";
        }

        function mostrarAutos() {
            const ul = document.getElementById('listaAutos');
            ul.innerHTML = "";

            listaAutos.forEach((auto, index) => {
                const li = document.createElement('li');
                li.textContent = `${auto.marca} ${auto.modelo} - Año: ${auto.anio}`;
                ul.appendChild(li);
            });
        }
    </script>