class Product { 
    constructor(name, price, year) {
        this.name = name;
        this.price = price;
        this.year = year;
    }
}

class UI {
    addProduct(product) {
       const productList = document.getElementById('product-list');
       const element = document.createElement('div');
       element.innerHTML = `
         <div class="card text-center mb-4">
                <div class="card-body">
                 <strong>Producto</strong>: ${product.name}
                 <strong>Precio</strong>: ${product.price}
                 <strong>Año</strong>: ${product.year}
                 <a href="#" class="btn btn-danger" name="delete">Borrar</a>
                </div>
         </div>
         `;
        productList.appendChild(element);
    }

    resetForm() {
        document.getElementById('product-form').reset();
        document.getElementById('year').value = '2018';
     }

    deleteProduct(element) {
        if(element.name === 'delete'){
            element.parentElement.parentElement.remove();
            this.showMessage('Producto eliminado satisfactoriamente', 'info');
        }
    }

    showMessage(message, cssClass) {
        const div = document.createElement('div');
        div.className = `alert alert-${cssClass} mt-4`;
        div.appendChild(document.createTextNode(message));
        // Mostrando en el DOM
        const container = document.querySelector('.container');
        const app = document.querySelector('#App');
        container.insertBefore(div, app);
        setTimeout(function() {
            const alertElement = document.querySelector('.alert');
            if (alertElement) {
                alertElement.remove();
            }
        }, 3000);
    }
}

// DOM Events 
document.getElementById('product-form')
.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const price = document.getElementById('price').value;
    const year = document.getElementById('year').value;

    const product = new Product(name, price, year); 

    const ui = new UI();
    if(name === '' || price === '' || year === '') {
        ui.showMessage('Por favor complete todos los campos', 'danger');
        return;
    }
    if(year < 2018) {
        ui.showMessage('El año del producto no puede ser menor a 2018', 'warning');
        return;
    }
    ui.addProduct(product);
    ui.resetForm();
    ui.showMessage('Producto agregado satisfactoriamente', 'success'); 
});

document.getElementById('product-list').addEventListener('click', function(e) {
    const ui = new UI();
    ui.deleteProduct(e.target);
    e.preventDefault();
});