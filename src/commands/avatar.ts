import { ChatInputCommandInteraction, EmbedBuilder, SlashCommandBuilder } from 'discord.js';
import { Command } from '../types/command';

const command: Command = {
    data: new SlashCommandBuilder()
        .setName('avatar')
        .setDescription('Muestra el avatar de un usuario')
        .addUserOption(option =>
            option
                .setName('usuario')
                .setDescription('Usuario del que quieres ver el avatar')
                .setRequired(false)
        ),
    
    async execute(interaction: ChatInputCommandInteraction) {
        const user = interaction.options.getUser('usuario') || interaction.user;
        
        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setTitle(`🖼️ Avatar de ${user.username}`)
            .setImage(user.displayAvatarURL({ size: 1024 }))
            .setDescription(`[Descargar imagen](${user.displayAvatarURL({ size: 1024 })})`)
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    },
};

export default command;
