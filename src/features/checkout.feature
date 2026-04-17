@saucedemo

Feature: Checkout
  As un cliente de Sauce Demo,
  I poder iniciar sesión, agregar productos al carrito y completar una compra
  So poder adquirir los productos que necesito

  @login4
  Scenario Outline: Validacion de compra hasta la pantalla Confirmacion
    Given que inicio sesión con "<usuario>" y "<constraseña>"
    When agrego el producto "<producto>" al carrito
    And completo el checkout con el nombre: "<firstName>" Apellido: "<lastName>" y Codigo Postal: "<codigoPostal>"
    Then debería ver la pantalla de confirmación de compra
    Examples:
      | usuario       | constraseña  | producto            | firstName | lastName | codigoPostal |
      | standard_user | secret_sauce | Sauce Labs Backpack | Edgar     | Prueba   | 12345        |