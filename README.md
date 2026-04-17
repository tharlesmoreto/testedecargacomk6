-----

## Guia de Instalação do k6 no Windows

Este README fornece instruções passo a passo para instalar o k6 no Windows, permitindo que você comece a realizar testes de carga e performance em suas aplicações.

-----

### O que é o k6?

**k6** é uma ferramenta moderna de teste de carga de código aberto, escrita em Go e extensível via JavaScript. Ela foi projetada para ser amigável ao desenvolvedor e integra-se facilmente em pipelines de CI/CD. Com o k6, você pode testar a performance de suas APIs, microsserviços e sites.

-----

### Pré-requisitos

Para instalar o k6 no Windows, você precisará de:

  * **Windows 10 ou superior:** Embora possa funcionar em versões anteriores, o Windows 10 oferece a melhor compatibilidade.
  * **Acesso à internet:** Para baixar os arquivos de instalação.

-----

### Métodos de Instalação

Você pode instalar o k6 no Windows usando um dos seguintes métodos:

1.  **Chocolatey (Recomendado)**
2.  **Gerenciador de Pacotes do Windows (winget)**
3.  **Instalação Manual**

-----

#### 1\. Instalação via Chocolatey (Recomendado)

O Chocolatey é um gerenciador de pacotes para Windows, similar ao `apt` no Linux ou `Homebrew` no macOS. É a maneira mais fácil e recomendada de instalar o k6.

**Passo a passo:**

1.  **Abra o PowerShell como Administrador:**

      * Clique com o botão direito no botão "Iniciar" do Windows.
      * Selecione "Windows PowerShell (Admin)" ou "Terminal (Admin)".

2.  **Instale o Chocolatey (se ainda não tiver):**

      * Cole o seguinte comando no PowerShell e pressione Enter. Certifique-se de que não há quebras de linha ao copiar:

    <!-- end list -->

    ```powershell
    Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
    ```

      * Confirme com `Y` se for solicitado.

3.  **Instale o k6 usando Chocolatey:**

      * Após a instalação do Chocolatey, execute o seguinte comando:

    <!-- end list -->

    ```powers2
    choco install k6
    ```

      * Confirme com `Y` se for solicitado.

4.  **Verifique a instalação:**

      * Feche e reabra o PowerShell (ou Terminal) para garantir que o PATH foi atualizado.
      * Execute o comando:

    <!-- end list -->

    ```powershell
    k6 version
    ```

      * Você deverá ver a versão do k6 instalada, confirmando a instalação bem-sucedida.

-----

#### 2\. Instalação via Gerenciador de Pacotes do Windows (winget)

O `winget` é o gerenciador de pacotes nativo do Windows, disponível nas versões mais recentes do sistema operacional.

**Passo a passo:**

1.  **Abra o Terminal ou Prompt de Comando:**

      * Você pode usar o Prompt de Comando, PowerShell ou Windows Terminal.
      * É recomendável abri-lo como Administrador.

2.  **Instale o k6 usando winget:**

      * Execute o seguinte comando:

    <!-- end list -->

    ```powershell
    winget install k6
    ```

      * Confirme as permissões se for solicitado.

3.  **Verifique a instalação:**

      * Feche e reabra o Terminal para garantir que o PATH foi atualizado.
      * Execute o comando:

    <!-- end list -->

    ```powershell
    k6 version
    ```

      * Você deverá ver a versão do k6 instalada.

-----

#### 3\. Instalação Manual

Se você preferir não usar um gerenciador de pacotes, pode baixar o executável do k6 diretamente.

**Passo a passo:**

1.  **Baixe o executável do k6:**

      * Vá para a página de releases do k6 no GitHub: [https://github.com/grafana/k6/releases](https://github.com/grafana/k6/releases)
      * Encontre a versão mais recente e baixe o arquivo `.zip` para Windows (geralmente nomeado algo como `k6-vX.Y.Z-windows-amd64.zip`, onde X.Y.Z é a versão).

2.  **Extraia o arquivo:**

      * Localize o arquivo `.zip` baixado.
      * Clique com o botão direito e selecione "Extrair tudo...".
      * Escolha um diretório de sua preferência para extrair, por exemplo, `C:\k6`. Certifique-se de que o executável `k6.exe` esteja diretamente dentro do diretório escolhido (e não em uma subpasta extra).

3.  **Adicione o k6 ao PATH do sistema:**

      * Esta etapa é crucial para que você possa executar `k6` de qualquer diretório no seu terminal.
      * Clique com o botão direito no botão "Iniciar" do Windows e selecione "Sistema".
      * Clique em "Configurações avançadas do sistema" (no lado direito ou inferior, dependendo da sua versão do Windows).
      * Na janela "Propriedades do Sistema", clique no botão "Variáveis de Ambiente...".
      * Na seção "Variáveis do sistema", encontre a variável `Path` e selecione-a.
      * Clique em "Editar...".
      * Clique em "Novo" e adicione o caminho completo para o diretório onde você extraiu o `k6.exe` (ex: `C:\k6`).
      * Clique em "OK" em todas as janelas para salvar as alterações.

4.  **Verifique a instalação:**

      * Feche e reabra o Prompt de Comando ou PowerShell.
      * Execute o comando:

    <!-- end list -->

    ```powershell
    k6 version
    ```

      * Você deverá ver a versão do k6 instalada.

-----

### Testando sua Instalação

Após a instalação, vamos criar um script de teste simples para garantir que tudo está funcionando.

1.  **Crie um arquivo JavaScript:**

      * Crie um novo arquivo chamado `teste_simples.js` em qualquer diretório (ex: na sua área de trabalho ou em uma pasta de projetos).
      * Cole o seguinte código no arquivo:

    <!-- end list -->

    ```javascript
    import http from 'k6/http';
    import { sleep } from 'k6';

    export default function () {
      http.get('https://test.k6.io');
      sleep(1);
    }
    ```

2.  **Execute o teste:**

      * Abra o Terminal ou Prompt de Comando.
      * Navegue até o diretório onde você salvou `teste_simples.js`.
      * Execute o comando:

    <!-- end list -->

    ```powershell
    k6 run teste_simples.js
    ```

      * Você deverá ver a saída do teste no seu terminal, indicando que o k6 está funcionando corretamente.

-----

### Atualizando o k6

Para atualizar o k6 para a versão mais recente:

  * **Chocolatey:**

    ```powershell
    choco upgrade k6
    ```

  * **winget:**

    ```powershell
    winget upgrade k6
    ```

  * **Manual:** Repita os passos de instalação manual, substituindo os arquivos antigos pelos novos.

-----

### Desinstalando o k6

Para remover o k6 do seu sistema:

  * **Chocolatey:**

    ```powershell
    choco uninstall k6
    ```

  * **winget:**

    ```powershell
    winget uninstall k6
    ```

  * **Manual:** Exclua o diretório onde você extraiu o `k6.exe` e remova o caminho correspondente da variável de ambiente `Path`.

-----

Com este guia, você está pronto para começar a usar o k6 para seus testes de performance no Windows\! Se tiver alguma dúvida ou encontrar problemas, consulte a documentação oficial do k6 ou a comunidade.