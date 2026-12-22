// Keep layout separate from the flat, ordered v2 answer list. Only questions
// get an index. Containers and explanatory content never consume an answer.
const controls = ['choices', 'notes', 'preview'];

function checkKeys(block, keys) {
  for (const key of Object.keys(block)) {
    if (key !== 'type' && !keys.includes(key)) throw new Error(`Unexpected ${key} on ${block.type} block`);
  }
}

function width(value) {
  if (value !== undefined && !(Number.isSafeInteger(value) && value > 0)) {
    throw new Error('minWidth must be a positive integer in pixels');
  }
  return value;
}

export function compose(blocks, preview) {
  const questions = [];

  function question({id, number, prompt, required, blocks}) {
    const parts = new Map();
    const body = visit(blocks, parts);
    if (!parts.size) throw new Error('A question needs choices, notes or a preview');
    const choices = parts.get('choices');
    const hasNotes = parts.has('notes');
    if (choices?.other && !hasNotes) throw new Error('Something else needs a notes block in the same question');
    const index = questions.length;
    questions.push({
      id, number, required, prompt, hasNotes, other: choices?.other === true, preview: parts.get('preview'),
      options: choices?.options, selection: choices?.selection
    });
    return {type: 'question', index, blocks: body, numbered: number !== undefined};
  }

  function visit(blocks, parts) {
    if (!Array.isArray(blocks) || !blocks.length) throw new Error('Provide a nonempty blocks array');
    return blocks.map(block => {
      if (typeof block === 'string') block = {type: 'markdown', text: block};
      const type = block?.type;
      if (type === 'stack' || type === 'columns') {
        checkKeys(block, type === 'columns' ? ['blocks', 'minWidth'] : ['blocks']);
        return {type, minWidth: width(block.minWidth), blocks: visit(block.blocks, parts)};
      }
      if (type === 'heading' || type === 'markdown') {
        checkKeys(block, ['text']);
        if (typeof block.text !== 'string' || !block.text.trim()) throw new Error(`Provide text for ${type}`);
        return {type, text: block.text};
      }
      if (type === 'visual') {
        checkKeys(block, ['html', 'height', 'minWidth', 'label']);
        if (block.label !== undefined && (typeof block.label !== 'string' || !block.label.trim())) throw new Error('Invalid visual label');
        return {type, preview: preview(block), label: block.label};
      }
      if (type === 'divider') {
        checkKeys(block, []);
        return {type};
      }
      if (type === 'question') {
        if (parts) throw new Error('Questions cannot contain other questions');
        checkKeys(block, ['id', 'number', 'prompt', 'required', 'blocks']);
        return question(block);
      }
      if (!controls.includes(type)) throw new Error(`Unknown block type: ${type}`);
      if (!parts) {
        // A standalone control is shorthand for a question with one piece.
        const {id, number, prompt, required, ...control} = block;
        return question({id, number, prompt, required, blocks: [control]});
      }
      if (parts.has(type)) throw new Error(`Use a separate question for each ${type} block`);
      parts.set(type, block);
      if (type === 'choices') {
        checkKeys(block, ['options', 'selection', 'other', 'minWidth']);
        if (!Array.isArray(block.options) || !block.options.length) throw new Error('A choices block needs options');
        if (block.other !== undefined && typeof block.other !== 'boolean') throw new Error('Invalid other flag');
        return {type, minWidth: width(block.minWidth)};
      }
      if (type === 'notes') {
        checkKeys(block, ['label', 'compact']);
        if (block.label !== undefined && (typeof block.label !== 'string' || !block.label.trim())) throw new Error('Invalid notes label');
        if (block.compact !== undefined && typeof block.compact !== 'boolean') throw new Error('Invalid compact flag');
        return {type, label: block.label, compact: block.compact};
      }
      checkKeys(block, ['html', 'height', 'minWidth', 'state', 'anchors']);
      return {type};
    });
  }

  const layout = visit(blocks);
  return {questions, layout};
}
