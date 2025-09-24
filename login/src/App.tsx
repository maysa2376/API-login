import React, { useState, useEffect } from 'react';

// O import do CSS foi removido. Os estilos agora estão incorporados abaixo.

// Interface para tipar os dados do usuário que vêm da API
interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  token: string; // Este é o accessToken
  refreshToken: string;
}

export default function App() {
  // Estados para os campos do formulário
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Estado para a mensagem de feedback (sucesso, erro, etc.)
  const [message, setMessage] = useState('');
  
  // Estado para armazenar os dados do usuário logado
  const [user, setUser] = useState<User | null>(null);
  
  // Efeito para verificar se o usuário já está logado ao carregar a página
  useEffect(() => {
    // Tenta obter os dados do usuário do localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      // Se encontrar, atualiza o estado para manter o usuário logado
      setUser(JSON.parse(storedUser));
    }
  }, []); // O array vazio [] faz com que este efeito rode apenas uma vez, no início

  // Função para lidar com o envio do formulário de login
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Impede o recarregamento da página
    
    // Validação simples
    if (!username || !password) {
      setMessage('Por favor, preencha o utilizador e a senha.');
      return;
    }

    try {
      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      const data = await response.json();

      // A API retorna a propriedade 'message' em caso de erro de credenciais
      if (data.message) {
        setMessage(`Falha no login: ${data.message}`);
        setUser(null); // Garante que não há usuário logado
        localStorage.removeItem('user'); // Limpa o localStorage em caso de falha
      } else {
        // Se o login for bem-sucedido, 'data' conterá os dados do usuário
        setUser(data);
        // Armazena os dados do usuário no localStorage para persistir a sessão
        localStorage.setItem('user', JSON.stringify(data));
        setMessage(''); // Limpa mensagens de erro anteriores
      }
    } catch (error) {
      setMessage('Erro de conexão. Por favor, tente novamente.');
      console.error("Erro ao fazer login:", error);
    }
  };

  // Função para fazer logout
  const handleLogout = () => {
    setUser(null); // Limpa o estado do usuário
    setUsername(''); // Limpa o campo de usuário
    setPassword(''); // Limpa o campo de senha
    setMessage(''); // Limpa qualquer mensagem
    localStorage.removeItem('user'); // Remove os dados do usuário do localStorage
  };

  return (
    <>
      <style>{`
        *, *::before, *::after { 
          box-sizing: border-box; 
        }

        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 1rem;
        }

        .container {
          background: #ffffff;
          padding: 2.5rem 2rem;
          border-radius: 1rem;
          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04);
          width: 100%;
          max-width: 380px;
          text-align: center;
        }

        .container h1 {
          font-size: 1.75rem;
          margin-bottom: 1.5rem;
          color: #1f2937;
        }

        .input-group {
          margin-bottom: 1.25rem;
          text-align: left;
        }

        label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
          color: #4b5563;
          font-weight: 500;
        }

        input[type="text"], input[type="password"] {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 1rem;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        input:focus {
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.2);
          outline: none;
        }

        button {
          width: 100%;
          background-color: #6366f1;
          color: #fff;
          font-weight: 600;
          padding: 0.85rem;
          border: none;
          border-radius: 0.5rem;
          font-size: 1rem;
          cursor: pointer;
          margin-top: 1rem;
          transition: background-color 0.2s;
        }

        button:hover {
          background-color: #4f46e5;
        }

        button.logout {
          background-color: #ef4444;
        }

        button.logout:hover {
          background-color: #dc2626;
        }

        .message {
          margin-top: 1.5rem;
          font-size: 0.9rem;
          font-weight: 500;
          color: #ef4444; /* Cor padrão para erro */
        }

        .welcome-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .welcome-text {
          color: #374151;
          font-size: 1.125rem;
        }

        .user-info {
          font-weight: 600;
          color: #1f2937;
        }
      `}</style>
      <div className="container">
        {user ? (
          // Se o usuário estiver logado, mostra a tela de boas-vindas
          <div className="welcome-container">
            <h1>Login bem-sucedido!</h1>
            <p className="welcome-text">
              Bem-vindo(a), <span className="user-info">{user.firstName} {user.lastName}</span>!
            </p>
            <button className="logout" onClick={handleLogout}>Sair</button>
          </div>
        ) : (
          // Se não, mostra o formulário de login
          <>
            <h1>Login</h1>
            <form onSubmit={handleSubmit} noValidate>
              <div className="input-group">
                <label htmlFor="username">Utilizador</label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Ex: emilys"
                />
              </div>
              <div className="input-group">
                <label htmlFor="password">Senha</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Ex: emilyspass"
                />
              </div>
              <button type="submit">Entrar</button>
              {message && (
                <div className="message">{message}</div>
              )}
            </form>
          </>
        )}
      </div>
    </>
  );
}

