@saucedemo

Feature: Carrito
  As un cliente de Sauce Demo,
  I poder iniciar sesión, agregar productos al carrito y completar una compra
  So poder adquirir los productos que necesito


  Scenario Outline: Agregar 1 producto al carrito
    Given que inicio sesión con "<usuario>" y "<contraseña>"
    When agrego el producto "<producto>" al carrito
    Then el carrito debería tener 1 producto
    Examples:
      | usuario       | contraseña   | producto                          |
      | standard_user | secret_sauce | Sauce Labs Backpack               |
      | standard_user | secret_sauce | Sauce Labs Bike Light             |
      | standard_user | secret_sauce | Sauce Labs Bolt T-Shirt           |
      | standard_user | secret_sauce | Sauce Labs Fleece Jacket          |
      | standard_user | secret_sauce | Sauce Labs Onesie                 |
      | standard_user | secret_sauce | Test.allTheThings() T-Shirt (Red) |

  Scenario Outline: Ver productos agregados en el carrito de compras
    Given que inicio sesión con "<usuario>" y "<contraseña>"
    When agrego el producto "<producto>" al carrito
    And navego al carrito
    Then debería ver el producto "<producto>" en el carrito
    Examples:
      | usuario       | contraseña   | producto            |
      | standard_user | secret_sauce | Sauce Labs Backpack |