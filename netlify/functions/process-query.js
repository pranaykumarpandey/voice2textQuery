const Anthropic = require('@anthropic-ai/sdk');
const fs = require('fs');
const path = require('path');

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Load college database
function loadCollegeData() {
  const dataPath = path.join(__dirname, '../../data/college-data.json');
  const data = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(data);
}

// Search database based on query intent
function searchDatabase(collegeData, queryType, searchTerm) {
  const results = {
    found: false,
    data: null,
    type: queryType
  };

  searchTerm = searchTerm.toLowerCase();

  switch (queryType) {
    case 'fee':
    case 'cost':
    case 'price':
      const course = collegeData.courses.find(c =>
        c.name.toLowerCase().includes(searchTerm) ||
        c.id.toLowerCase().includes(searchTerm)
      );
      if (course) {
        results.found = true;
        results.data = {
          course: course.name,
          fee: course.fee,
          duration: course.duration,
          description: course.description
        };
      }
      break;

    case 'facilities':
    case 'facility':
      const facility = collegeData.facilities.find(f =>
        f.name.toLowerCase().includes(searchTerm)
      );
      if (facility) {
        results.found = true;
        results.data = facility;
      } else {
        results.found = true;
        results.data = collegeData.facilities;
      }
      break;

    case 'courses':
    case 'programs':
      results.found = true;
      results.data = collegeData.courses;
      break;

    case 'admissions':
      results.found = true;
      results.data = collegeData.admissions;
      break;

    case 'contact':
      results.found = true;
      results.data = collegeData.college;
      break;

    default:
      // Search across all courses
      const matchingCourse = collegeData.courses.find(c =>
        c.name.toLowerCase().includes(searchTerm) ||
        c.description.toLowerCase().includes(searchTerm)
      );
      if (matchingCourse) {
        results.found = true;
        results.data = matchingCourse;
      }
  }

  return results;
}

// Helper function to parse JSON from Claude's response (may include markdown code blocks)
function parseJSONResponse(text) {
  try {
    // Try parsing directly first
    return JSON.parse(text);
  } catch (e) {
    // If that fails, try extracting JSON from markdown code blocks
    const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[1]);
    }
    // If still no match, try finding raw JSON
    const rawMatch = text.match(/\{[\s\S]*\}/);
    if (rawMatch) {
      return JSON.parse(rawMatch[0]);
    }
    throw new Error('Could not parse JSON from response');
  }
}

exports.handler = async (event) => {
  // Only accept POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { transcript } = JSON.parse(event.body);

    if (!transcript) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Transcript is required' })
      };
    }

    const collegeData = loadCollegeData();

    // Step 1: Use Claude to understand the query and extract intent
    const intentMessage = await anthropic.messages.create({
      model: 'claude-opus-4-1',
      max_tokens: 500,
      messages: [
        {
          role: 'user',
          content: `You are a college inquiry assistant. Analyze this user query and extract:
1. The intent/query_type (fee, facilities, courses, admissions, contact, etc)
2. The search_term they're asking about

User query: "${transcript}"

Respond in JSON format like:
{"query_type": "fee", "search_term": "computer science", "question": "What is the user asking?"}`
        }
      ]
    });

    const intentText = intentMessage.content[0].text;
    const intentData = parseJSONResponse(intentText);

    // Step 2: Search the database
    const searchResults = searchDatabase(collegeData, intentData.query_type, intentData.search_term);

    // Step 3: Use Claude to verify and format the response
    const verificationMessage = await anthropic.messages.create({
      model: 'claude-opus-4-1',
      max_tokens: 500,
      messages: [
        {
          role: 'user',
          content: `A college information assistant received this query: "${transcript}"

The system extracted this intent: ${JSON.stringify(intentData)}

And found this data in the database:
${JSON.stringify(searchResults, null, 2)}

Please verify if the data matches the user's query. If it does, format a clear, conversational response that answers their question. If data wasn't found, politely inform them and suggest what we can help with.

Keep the response concise and friendly, as if speaking to someone on a phone call.`
        }
      ]
    });

    const verifiedResponse = verificationMessage.content[0].text;

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        transcript: transcript,
        query_intent: intentData,
        search_results: searchResults,
        verified_response: verifiedResponse,
        audio_text: verifiedResponse
      })
    };

  } catch (error) {
    console.error('Error processing query:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'Failed to process query',
        details: error.message
      })
    };
  }
};
