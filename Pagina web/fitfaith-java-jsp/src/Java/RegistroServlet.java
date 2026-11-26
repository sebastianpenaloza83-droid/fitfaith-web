import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

// Ruta del Servlet
@WebServlet("/RegistroServlet")
public class RegistroServlet extends HttpServlet {

    // Método GET (Punto 2 de la rúbrica)
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // Simplemente redirige a la vista del formulario
        request.getRequestDispatcher("/registro.jsp").forward(request, response);
    }

    // Método POST (Punto 2 de la rúbrica)
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // Recibir los parámetros del formulario HTML
        request.setCharacterEncoding("UTF-8");
        String nombre = request.getParameter("nombre");
        String documento = request.getParameter("documento");
        String email = request.getParameter("email");
        
        // Simulación de procesamiento (Aquí iría la lógica JDBC a MySQL)
        String mensajeRespuesta = "¡Registro exitoso! Bienvenid@ " + nombre + " (Doc: " + documento + ").";
        
        // Enviar respuesta de vuelta al JSP
        request.setAttribute("mensaje", mensajeRespuesta);
        request.getRequestDispatcher("/registro.jsp").forward(request, response);
    }
}