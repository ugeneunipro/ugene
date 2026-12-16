set(UGENE_PLUGIN_ID smith_waterman)
set(UGENE_PLUGIN_NAME "Smith-Waterman")

file(GLOB_RECURSE SRCS src/*.cpp src/*.c src/*.h)

include(${CMAKE_SOURCE_DIR}/cmake/Plugin.cmake)
