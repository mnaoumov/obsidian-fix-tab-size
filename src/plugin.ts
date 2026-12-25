import { OpenDemoVaultCommandHandler } from '@mnaoumov/obsidian-lib/command-handlers/open-demo-vault-command-handler';
import { PluginBase } from '@mnaoumov/obsidian-lib/plugin/plugin';

import { FixTabSizeComponent } from './fix-tab-size-component.ts';

export class Plugin extends PluginBase {
  protected override getGitHubRepo(): string {
    return 'mnaoumov/obsidian-fix-tab-size';
  }

  protected override async onloadImpl(): Promise<void> {
    this.addChild(
      new FixTabSizeComponent({
        app: this.app
      })
    );

    await this.commandHandlerComponent.registerCommandHandlers(() => [
      new OpenDemoVaultCommandHandler({
        app: this.app,
        pluginId: this.manifest.id,
        pluginNoticeComponent: this.pluginNoticeComponent,
        pluginVersion: this.manifest.version
      })
    ]);
  }
}
