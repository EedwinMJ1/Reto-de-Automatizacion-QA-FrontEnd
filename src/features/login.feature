@saucedemo

Feature: Login
  As un cliente de Sauce Demo,
  I poder iniciar sesión, agregar productos al carrito y completar una compra
  So poder adquirir los productos que necesito

  Scenario Outline: Login exitoso con credenciales válidas
    Given que me encuentro en el login
    When ingreso usuario "<usuario>" y contraseña "<contraseña>"
    Then debería ver la página de productos
    Examples:
      | usuario       | contraseña   |
      | standard_user | secret_sauce |

  Scenario Outline: Login fallido con credenciales de Usuario bloqueado
    Given que me encuentro en el login
    When ingreso usuario "<usuario>" y contraseña "<contraseña>"
    Then debería ver mensaje de usuario bloqueado
    Examples:
      | usuario         | contraseña   |
      | locked_out_user | secret_sauce |