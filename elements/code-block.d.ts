export interface CodeTab { id: string; label: string; code: string; language?: string }
/**
 * <tn-code-block>

 */
export declare class CodeBlock extends HTMLElement {
  tabs: CodeTab[];
  label: string;
  copy: { label: string; copiedLabel: string; name: string; };
}
declare global {
  interface HTMLElementTagNameMap {
    'tn-code-block': CodeBlock;
  }
}
