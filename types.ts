
export interface TRIPO {
  t: string; // Task
  r: string; // Role
  i: string; // Input
  p: string; // Process
  o: string; // Output
}

export interface ActionStep {
  title: string;
  text: string;
}

export interface TrainingModule {
  id: string;
  title: string;
  difficulty: string;
  goal: string;
}

export interface AnalysisResult {
  risk_score: number;
  risk_level: 'low' | 'medium' | 'high';
  top_signals: string[];
  tripo: TRIPO;
  action_steps: ActionStep[];
  recommended_training: TrainingModule[];
  meta: {
    engine_version: string;
    updated_at: string;
  };
  calm_line: string;
}

// --- NPC Scenario Types ---

export type ResponseType = 'emotion' | 'verify' | 'stoploss' | 'help' | 'compliance' | 'neutral';

export interface ScenarioChoice {
  choice_id: string;
  text: string;
  type: 'risk' | 'neutral' | 'safe'; // Keeping for backward compatibility or simple logic
  responseType: ResponseType;
  feedback: {
    risk_delta: number; // e.g., +10, -10
    wittgenstein_hint: string; // Specific feedback for this choice
    signals_added?: string[];
  };
}

export interface ScenarioTurn {
  turn_id: number;
  npc_line: string;
  narrator_line?: string;
  user_choices: ScenarioChoice[];
  system_update: {
    base_risk_score: number; // The starting risk for this turn before user action
    top_signals: string[]; // Signals present at start of turn
    tripo_update: Partial<TRIPO>;
    wittgenstein_hint: string; // General hint for the turn
  };
}

export interface Scenario {
  id: string;
  title: string;
  difficulty: string;
  learning_objectives: string[];
  scene_setup: {
    environment: string;
    ui_style: string;
    safety_disclaimer: string;
  };
  dialogue_turns: ScenarioTurn[];
  success_criteria: string[];
  fail_states: string[];
  debrief: {
    summary: string;
  };
}
