package calculator

class Calculator {
    fun add(a: Double, b: Double): Double = a + b
    fun subtract(a: Double, b: Double): Double = a - b
    fun multiply(a: Double, b: Double): Double = a * b
    fun divide(a: Double, b: Double): Double {
        require(b != 0.0) { "Division by zero" }
        return a / b
    }
}

fun main() {
    val calc = Calculator()
    println("Calculator demo in Kotlin")
    println("2 + 3 = ${calc.add(2.0, 3.0)}")
    println("7 - 4 = ${calc.subtract(7.0, 4.0)}")
    println("6 * 5 = ${calc.multiply(6.0, 5.0)}")
    println("8 / 2 = ${calc.divide(8.0, 2.0)}")
}



