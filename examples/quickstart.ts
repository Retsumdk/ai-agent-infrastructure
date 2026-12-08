import { Agent, AgentOrchestrator } from '../frameworks/agent-orchestration/src/index.ts';

const greeter = new Agent({
  name: 'GREETER',
  schedule: '0 * * * *',
  task: async (context) => {
    context.logger.info('hello from the scheduled task');
  },
});

const orchestrator = new AgentOrchestrator({ agents: [greeter], hubName: 'QUICKSTART' });
await orchestrator.start();
await orchestrator.stop();
