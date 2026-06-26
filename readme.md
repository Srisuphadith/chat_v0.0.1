# Chat V0.0.1

---
- app link : http://mihate.3bbddns.com:11250
- prove of concept responsive design and deploy pipeline
    - use ct in proxmox to deploy dev server
    - use nginx in ct to protect backend by reverse proxy
    - use 3bbddns to forwardport nginx
    - use 1-2 day to complete this
- database structure
<img src="./img/chat_V0.0.1.png">

- usecase diagram
<img src="./img/Chat_v0.0.1_usecase.png">

- functional requirement
    - responsive design (not complete yet)
    - guest can register to user
    - user can login
    - user can add friends by search other username
    - user can send message in chat room
    - user can logout

- non-functional requirement
    - rate limit of backend (in future)
    - refresh token (in future, urgent)

---

# Tools
- deploy
    - Proxmox
    - 3bbddns
    - nginx
    - ct on proxmox
    - 3bb router
- dev
    - vite react on bun runtime
    - fast api backend
    - mysql database
    - phpmyadmin for manage mysql
- web for research tools
    - w3school
    - document of lib (heroui,react)
- LLM for research tools
    - chatGPT free (debug,learn new method, impove code logic)
