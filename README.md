# 🤖 Bot de Discord con TypeScript

Un bot de Discord completo y funcional desarrollado con **TypeScript** y **Discord.js v14**.

## ✨ Características

- ✅ Escrito completamente en TypeScript con tipado estricto
- ✅ Sistema de comandos slash modular
- ✅ Manejo de eventos (miembros nuevos, mensajes, etc.)
- ✅ Comandos de administración y utilidad
- ✅ Embeds informativos
- ✅ Manejo de errores robusto
- ✅ Fácil de extender y personalizar

## 📋 Comandos Disponibles

| Comando | Descripción | Permisos |
|---------|-------------|----------|
| `/ping` | Muestra la latencia del bot | Ninguno |
| `/info servidor` | Información del servidor | Ninguno |
| `/info bot` | Información del bot | Ninguno |
| `/avatar [usuario]` | Muestra el avatar de un usuario | Ninguno |
| `/userinfo [usuario]` | Información detallada de un usuario | Ninguno |
| `/clear <cantidad>` | Elimina mensajes del canal | Gestionar Mensajes |
| `/say <mensaje> [canal]` | Hace que el bot envíe un mensaje | Gestionar Mensajes |

## 🚀 Instalación

### Requisitos previos

- Node.js v16.11.0 o superior
- npm o yarn
- Una aplicación de Discord (bot token)

### Paso 1: Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd Discord-Bot
```

### Paso 2: Instalar dependencias

```bash
npm install
```

### Paso 3: Configurar variables de entorno

1. Copia el archivo `.env.example` y renómbralo a `.env`
2. Completa las variables con tus datos:

```env
DISCORD_TOKEN=tu_token_del_bot
CLIENT_ID=id_de_tu_aplicacion
GUILD_ID=id_del_servidor_de_prueba (opcional)
```

#### ¿Cómo obtener estas credenciales?

1. Ve al [Portal de Desarrolladores de Discord](https://discord.com/developers/applications)
2. Crea una nueva aplicación o selecciona una existente
3. En la sección "Bot", copia el token (`DISCORD_TOKEN`)
4. En "General Information", copia el Application ID (`CLIENT_ID`)
5. Para el `GUILD_ID`, habilita el modo desarrollador en Discord, haz clic derecho en tu servidor y copia el ID

### Paso 4: Compilar el proyecto

```bash
npm run build
```

### Paso 5: Registrar los comandos

```bash
npm run deploy
```

### Paso 6: Iniciar el bot

```bash
npm start
```

## 🛠️ Desarrollo

Durante el desarrollo, puedes usar estos comandos:

```bash
# Ejecutar en modo desarrollo (con ts-node)
npm run dev

# Compilar en modo watch (recompila automáticamente)
npm run watch

# Compilar el proyecto
npm run build

# Iniciar el bot (requiere compilación previa)
npm start
```

## 📁 Estructura del Proyecto

```
Discord-Bot/
├── src/
│   ├── commands/          # Comandos del bot
│   │   ├── ping.ts
│   │   ├── info.ts
│   │   ├── avatar.ts
│   │   ├── userinfo.ts
│   │   ├── clear.ts
│   │   └── say.ts
│   ├── types/             # Tipos de TypeScript
│   │   ├── command.ts
│   │   └── client.ts
│   ├── index.ts           # Archivo principal del bot
│   └── deploy-commands.ts # Script para registrar comandos
├── dist/                  # Código compilado (generado)
├── .env                   # Variables de entorno (no incluir en git)
├── .env.example           # Ejemplo de variables de entorno
├── .gitignore
├── tsconfig.json          # Configuración de TypeScript
├── package.json
└── README.md
```

## ➕ Agregar nuevos comandos

1. Crea un nuevo archivo en `src/commands/` (ejemplo: `hola.ts`)
2. Usa la siguiente plantilla:

```typescript
import { ChatInputCommandInteraction, SlashCommandBuilder } from 'discord.js';
import { Command } from '../types/command';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('hola')
        .setDescription('Saluda al usuario'),
    
    async execute(interaction: ChatInputCommandInteraction) {
        await interaction.reply(`¡Hola ${interaction.user}! 👋`);
    },
};

export default command;
```

3. Recompila el proyecto: `npm run build`
4. Registra los comandos: `npm run deploy`
5. Reinicia el bot

## 🔧 Configuración de Permisos

Para invitar el bot a tu servidor, usa este formato de URL:

```
https://discord.com/api/oauth2/authorize?client_id=TU_CLIENT_ID&permissions=8&scope=bot%20applications.commands
```

Reemplaza `TU_CLIENT_ID` con tu Client ID. Los permisos `8` otorgan privilegios de administrador. Para permisos más específicos, usa el [Calculador de Permisos de Discord](https://discordapi.com/permissions.html).

## 📝 Notas importantes

- Los comandos globales pueden tardar hasta 1 hora en propagarse. Para pruebas rápidas, usa `GUILD_ID` en el `.env`
- El bot necesita los intents apropiados habilitados en el portal de desarrolladores
- Asegúrate de que el bot tenga los permisos necesarios en tu servidor

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🆘 Soporte

Si tienes problemas o preguntas:

1. Revisa la [documentación de Discord.js](https://discord.js.org/)
2. Consulta la [guía oficial de Discord](https://discord.com/developers/docs/intro)
3. Abre un issue en este repositorio

---

**¡Disfruta de tu bot de Discord!** 🎉
