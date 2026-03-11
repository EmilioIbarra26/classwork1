function printMatrix(n) {
    // Recorre las filas de la matriz
    for (let i = 0; i < n; i++) {

        // guarda el contenido de cada fila
        let row = "";

        // Recorre las columnas de la matriz
        for (let j = 0; j < n; j++) {

            // Agrega a la fila la posición [fila,columna]
            row += `[${i},${j}] `;
        }

        // Imprime la fila completa cuando termina el ciclo
        console.log(row);
    }
}

// función con tamaño 2
printMatrix(2);