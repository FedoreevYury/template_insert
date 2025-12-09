#fills in template lines of code
##author
- Федореев Юрий Алексеевич
- М3115

##plugin description
- This plugin is designed to fill in template lines of code and save programmers time.
- The plugin stores a set of ready-made templates (cycles, sorting, main...)
- When called, the plugin inserts the selected template at the current cursor position
- It is possible to extract/correct templates through the interface
- You can bind specific keys to insert templates
  
##instructions
- You need to download the plugin from GitHub.
- go to settings - extensions - click on three dots - install from VSIX - open the folder with the extension - specify the path to the file: template-0.0.1.vsix. Congratulations, the extension has been added
###templateFiller.insertTemplate
- command to insert a template
- You can bind keys for it
###templateFiller.editTemplates
- сommand for changing/adding new templates
- You can bind keys for it
- When you execute this command, the file will open for editing. name file: templates.json
