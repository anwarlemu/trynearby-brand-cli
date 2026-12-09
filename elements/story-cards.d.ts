export interface Story { name: string; place?: string; result: string; quote?: string; stats?: { value: string; label: string }[]; face?: string; tone?: 'peach' | 'lavender' | 'white' }
/**
 * <tn-story-cards>

 */
export declare class StoryCards extends HTMLElement {
  stories: Story[];
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-story-cards': StoryCards;
  }
}
