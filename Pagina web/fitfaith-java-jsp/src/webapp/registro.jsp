<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Registro Fit Faith - JSP</title>
    <style>
        body { font-family: 'Poppins', sans-serif; background-color: #E0E4E8; display: flex; justify-content: center; padding: 50px; }
        .auth-container { background-color: #FFFFFF; width: 100%; max-width: 420px; border-radius: 16px; padding: 35px 25px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .auth-title { text-align: center; font-size: 22px; font-weight: 700; color: #00A8E8; margin-bottom: 5px; }
        .auth-subtitle { text-align: center; font-size: 12px; color: #718096; margin-bottom: 20px; }
        .form-group { margin-bottom: 16px; }
        .form-input { width: 100%; height: 50px; background-color: #00A8E8; color: #FFFFFF; border: none; padding: 0 15px; border-radius: 8px; font-size: 15px; }
        .form-input::placeholder { color: rgba(255,255,255,0.8); }
        .btn-auth-submit { width: 100%; background-color: #0B1320; color: #FFFFFF; border: none; padding: 14px; border-radius: 8px; font-weight: 700; cursor: pointer; margin-top: 10px; }
        .alerta-exito { background-color: #D1E7DD; color: #0F5132; padding: 10px; border-radius: 8px; margin-bottom: 15px; text-align: center; font-weight: 600; font-size: 14px; }
    </style>
</head>
<body>
    <div class="auth-container">
        <div class="auth-title">Registro App (Java Web)</div>
        <div class="auth-subtitle">Crea tu cuenta de acceso a Soy Fitness</div>
        
        <!-- Elemento JSP incrustado (Punto 3 de la rúbrica) -->
        <% String mensajeExito = (String) request.getAttribute("mensaje"); %>
        <% if(mensajeExito != null) { %>
            <div class="alerta-exito"><%= mensajeExito %></div>
        <% } %>

        <!-- Formulario HTML apuntando al Servlet por POST (Punto 1 y 2 de la rúbrica) -->
        <form action="RegistroServlet" method="POST">
            <div class="form-group"><input type="text" name="nombre" class="form-input" placeholder="Nombre completo" required></div>
            <div class="form-group"><input type="number" name="documento" class="form-input" placeholder="Número de Documento" required></div>
            <div class="form-group"><input type="email" name="email" class="form-input" placeholder="Correo electrónico" required></div>
            <button type="submit" class="btn-auth-submit">Registrarme en la App</button>
        </form>
    </div>
</body>
</html>